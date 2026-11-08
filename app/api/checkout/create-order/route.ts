import { NextRequest, NextResponse } from "next/server";
import {
  calculateMarketplaceSplit,
  createCashfreeOrder,
  SplitItemInput,
} from "@/lib/payments/cashfree-split";

/**
 * Server-side Order & Cashfree Session Creation
 * NOTE: Legal and GST/tax compliance review is needed for marketplace TCS
 * (Tax Collected at Source under Section 52 of CGST Act) and Cashfree vendor
 * settlement agreements.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, customer, shippingAddress, paymentMethod } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Shopping bag is empty." },
        { status: 400 }
      );
    }

    if (!customer?.phone || !customer?.name || !shippingAddress?.addressLine1) {
      return NextResponse.json(
        { success: false, message: "Missing required contact or shipping details." },
        { status: 400 }
      );
    }

    // 1. Calculate Multi-Seller Splits
    const splitItems: SplitItemInput[] = items.map((it: any) => ({
      productId: it.product.id,
      sellerId: it.product.store?.sellerId || it.product.storeId,
      storeName: it.product.store?.storeName || "Master Artisan",
      cashfreeVendorId:
        it.product.store?.cashfreeVendorId || `CF_VENDOR_${it.product.storeId.toUpperCase()}`,
      unitPrice: it.product.price,
      quantity: it.quantity,
    }));

    const commissionPercent = Number(process.env.NEXT_PUBLIC_PLATFORM_COMMISSION_PERCENT || 10);
    const splitResult = calculateMarketplaceSplit(splitItems, commissionPercent);

    // 2. Compute shipping & total
    const shippingFee = splitResult.grossAmount >= 2500 ? 0 : 150;
    const totalOrderAmount = splitResult.grossAmount + shippingFee;

    // 3. Generate Unique Order Number
    const orderNumber = `HAST-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const orderId = `order_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // 4. Create Cashfree Order with Easy Split
    const cashfreeSession = await createCashfreeOrder({
      orderId,
      orderAmount: totalOrderAmount,
      customerDetails: {
        customerId: `cust_${customer.phone.replace(/\D/g, "") || Date.now()}`,
        customerName: customer.name,
        customerEmail: customer.email || "patron@hastkala.in",
        customerPhone: customer.phone.replace(/\D/g, ""),
      },
      splits: splitResult.cashfreeSplitPayload,
    });

    return NextResponse.json({
      success: true,
      orderId,
      orderNumber,
      totalAmount: totalOrderAmount,
      shippingFee,
      splitResult,
      cashfreeSession,
    });
  } catch (error: any) {
    console.error("Order creation failed:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create order session." },
      { status: 500 }
    );
  }
}
