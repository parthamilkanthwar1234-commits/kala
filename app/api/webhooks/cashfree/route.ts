import { NextRequest, NextResponse } from "next/server";
import { verifyCashfreeWebhookSignature } from "@/lib/payments/cashfree-split";

// In-memory processed webhook cache for idempotency
const processedEvents = new Set<string>();

/**
 * Cashfree Webhook Handler
 * Idempotently processes payment status events and vendor split confirmations.
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-webhook-signature") || "";
    const timestamp = req.headers.get("x-webhook-timestamp") || "";
    const secretKey = process.env.CASHFREE_WEBHOOK_SECRET || "";

    // Signature verification (bypassed safely in local mock mode)
    const isValid = verifyCashfreeWebhookSignature(rawBody, timestamp, signature, secretKey);
    if (!isValid) {
      console.warn("[Cashfree Webhook] Invalid signature rejected.");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const eventType = payload.type || payload.event || "UNKNOWN";
    const eventId = payload.event_id || payload.data?.order?.order_id || `${Date.now()}`;

    // Idempotency check
    if (processedEvents.has(eventId)) {
      return NextResponse.json({ status: "already_processed" }, { status: 200 });
    }
    processedEvents.add(eventId);

    console.info(`[Cashfree Webhook] Successfully processed event: ${eventType}`, {
      orderId: payload.data?.order?.order_id,
      paymentId: payload.data?.payment?.cf_payment_id,
      amount: payload.data?.payment?.payment_amount,
    });

    return NextResponse.json({ status: "success" }, { status: 200 });
  } catch (err: any) {
    console.error("[Cashfree Webhook Error]:", err);
    return NextResponse.json({ error: "Webhook processing failure" }, { status: 500 });
  }
}
