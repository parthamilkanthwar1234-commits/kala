/**
 * HASTKALA CASHFREE EASY SPLIT PAYMENT ENGINE
 *
 * Facilitates multi-seller marketplace order splits where an individual order
 * may contain products from multiple independent rural/urban artisans.
 *
 * NOTE: Legal and GST/tax compliance review is needed for marketplace TCS
 * (Tax Collected at Source under Section 52 of the CGST Act) and Cashfree
 * marketplace vendor settlement agreements before production deployment.
 */

export interface SplitItemInput {
  productId: string;
  sellerId: string;
  storeName: string;
  cashfreeVendorId: string;
  unitPrice: number;
  quantity: number;
}

export interface VendorSplit {
  vendorId: string;
  sellerId: string;
  storeName: string;
  grossAmount: number;
  sellerAmount: number; // 90% default
  platformCommission: number; // 10% default
  itemsCount: number;
}

export interface SplitCalculationResult {
  grossAmount: number;
  totalSellerAmount: number;
  totalPlatformCommission: number;
  commissionPercent: number;
  vendorSplits: VendorSplit[];
  cashfreeSplitPayload: Array<{
    vendor_id: string;
    amount: number;
  }>;
}

/**
 * Calculates marketplace split between artisans and platform.
 * Test case specification:
 * Rs 1,000 order with 10% commission yields:
 * - Seller Share: Rs 900
 * - Platform Commission: Rs 100
 */
export function calculateMarketplaceSplit(
  items: SplitItemInput[],
  commissionPercent = 10
): SplitCalculationResult {
  if (!items || items.length === 0) {
    return {
      grossAmount: 0,
      totalSellerAmount: 0,
      totalPlatformCommission: 0,
      commissionPercent,
      vendorSplits: [],
      cashfreeSplitPayload: [],
    };
  }

  const vendorMap = new Map<string, VendorSplit>();
  let grossAmount = 0;
  let totalPlatformCommission = 0;
  let totalSellerAmount = 0;

  for (const item of items) {
    const itemTotal = Number((item.unitPrice * item.quantity).toFixed(2));
    const commission = Number(((itemTotal * commissionPercent) / 100).toFixed(2));
    const sellerShare = Number((itemTotal - commission).toFixed(2));

    grossAmount = Number((grossAmount + itemTotal).toFixed(2));
    totalPlatformCommission = Number((totalPlatformCommission + commission).toFixed(2));
    totalSellerAmount = Number((totalSellerAmount + sellerShare).toFixed(2));

    const vendorKey = item.cashfreeVendorId || item.sellerId;
    const existing = vendorMap.get(vendorKey);

    if (existing) {
      existing.grossAmount = Number((existing.grossAmount + itemTotal).toFixed(2));
      existing.sellerAmount = Number((existing.sellerAmount + sellerShare).toFixed(2));
      existing.platformCommission = Number(
        (existing.platformCommission + commission).toFixed(2)
      );
      existing.itemsCount += item.quantity;
    } else {
      vendorMap.set(vendorKey, {
        vendorId: vendorKey,
        sellerId: item.sellerId,
        storeName: item.storeName,
        grossAmount: itemTotal,
        sellerAmount: sellerShare,
        platformCommission: commission,
        itemsCount: item.quantity,
      });
    }
  }

  const vendorSplits = Array.from(vendorMap.values());

  // Cashfree Easy Split format for create order API
  const cashfreeSplitPayload = vendorSplits.map((v) => ({
    vendor_id: v.vendorId,
    amount: v.sellerAmount,
  }));

  return {
    grossAmount,
    totalSellerAmount,
    totalPlatformCommission,
    commissionPercent,
    vendorSplits,
    cashfreeSplitPayload,
  };
}

export interface CreateOrderParams {
  orderId: string;
  orderAmount: number;
  orderCurrency?: string;
  customerDetails: {
    customerId: string;
    customerEmail: string;
    customerPhone: string;
    customerName: string;
  };
  splits: Array<{
    vendor_id: string;
    amount: number;
  }>;
}

export interface PaymentSessionResponse {
  paymentSessionId: string;
  orderId: string;
  isMock: boolean;
  environment: "TEST" | "PROD";
}

/**
 * Creates Cashfree order session with Easy Split allocations.
 * In local development without live API keys, generates a realistic mock session.
 */
export async function createCashfreeOrder(
  params: CreateOrderParams
): Promise<PaymentSessionResponse> {
  const appId = process.env.CASHFREE_APP_ID;
  const secretKey = process.env.CASHFREE_SECRET_KEY;
  const env = (process.env.CASHFREE_ENV || "TEST") as "TEST" | "PROD";

  // Check if live credentials exist
  const isMock = !appId || appId.includes("PLACEHOLDER") || !secretKey || secretKey.includes("PLACEHOLDER");

  if (isMock) {
    const mockSessionId = `session_mock_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    return {
      paymentSessionId: mockSessionId,
      orderId: params.orderId,
      isMock: true,
      environment: env,
    };
  }

  // Cashfree PG API v2023-08-01
  const baseUrl =
    env === "PROD" ? "https://api.cashfree.com/pg" : "https://sandbox.cashfree.com/pg";

  const response = await fetch(`${baseUrl}/orders`, {
    method: "POST",
    headers: {
      "x-client-id": appId,
      "x-client-secret": secretKey,
      "x-api-version": "2023-08-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      order_id: params.orderId,
      order_amount: params.orderAmount,
      order_currency: params.orderCurrency || "INR",
      customer_details: {
        customer_id: params.customerDetails.customerId,
        customer_email: params.customerDetails.customerEmail,
        customer_phone: params.customerDetails.customerPhone,
        customer_name: params.customerDetails.customerName,
      },
      order_meta: {
        return_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/checkout/success?order_id={order_id}`,
        notify_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/webhooks/cashfree`,
      },
      order_splits: params.splits,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || `Cashfree API returned ${response.status}`);
  }

  return {
    paymentSessionId: data.payment_session_id,
    orderId: data.order_id,
    isMock: false,
    environment: env,
  };
}

/**
 * Validates Cashfree Webhook Signature using crypto HMAC SHA256.
 */
export function verifyCashfreeWebhookSignature(
  rawBody: string,
  timestamp: string,
  signature: string,
  secretKey: string
): boolean {
  if (!secretKey || secretKey.includes("PLACEHOLDER")) {
    return true; // permit in mock mode
  }

  try {
    const crypto = require("crypto");
    const data = timestamp + rawBody;
    const expectedSignature = crypto
      .createHmac("sha256", secretKey)
      .update(data)
      .digest("base64");
    return expectedSignature === signature;
  } catch (err) {
    console.error("Signature verification failed", err);
    return false;
  }
}
