"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ArrowLeft,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  MapPin,
  Calendar,
  ShieldCheck,
  X,
  Star,
} from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import { SITE_NAME } from "@/config/site";
import ReviewModal from "@/components/craft/ReviewModal";
import ReturnRequestModal from "@/components/craft/ReturnRequestModal";

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params?.id as string;

  const [order, setOrder] = useState<any>(null);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("Customer requested cancellation");
  const [isCancelled, setIsCancelled] = useState(false);
  const [reviewItem, setReviewItem] = useState<any>(null);
  const [returnItem, setReturnItem] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const orders = JSON.parse(localStorage.getItem("hastkala_orders") || "[]");
      const found = orders.find((o: any) => o.id === orderId);
      if (found) {
        setOrder(found);
        if (found.status === "cancelled") setIsCancelled(true);
      }
    } catch (e) {
      console.error(e);
    }
  }, [orderId]);

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#4A3728]">Order Not Found</h1>
        <p className="text-xs text-[#7A6A5A]">The requested order could not be located.</p>
        <Link
          href="/orders"
          className="inline-block px-5 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold"
        >
          View All Orders
        </Link>
      </div>
    );
  }

  const handleCancelOrder = () => {
    try {
      const orders = JSON.parse(localStorage.getItem("hastkala_orders") || "[]");
      const updated = orders.map((o: any) =>
        o.id === orderId
          ? {
              ...o,
              status: "cancelled",
              cancellationReason: cancelReason,
              paymentStatus: "refunded",
            }
          : o
      );
      localStorage.setItem("hastkala_orders", JSON.stringify(updated));
      setIsCancelled(true);
      setOrder({ ...order, status: "cancelled", cancellationReason: cancelReason });
      setCancelModalOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  const milestones = [
    { label: "Order Placed", desc: "Payment received & verified", done: true },
    { label: "Artisan Confirmed", desc: "Materials inspected & reserved", done: true },
    { label: "Handcrafting / Finishing", desc: "Undergoing traditional crafting", done: !isCancelled },
    { label: "Insured Dispatch", desc: `${order.carrierName}`, done: false },
    { label: "Delivered", desc: "Doorstep delivery with maker certificate", done: false },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-4 bg-[#7C8B6F]/20 border border-[#7C8B6F] text-[#4A3728] rounded-craft text-xs flex items-center justify-between gap-2 animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#7C8B6F] shrink-0" />
            <span className="font-semibold">{toastMessage}</span>
          </div>
          <Link
            href="/returns"
            className="text-xs font-semibold text-[#B9613F] hover:underline"
          >
            Go to Returns & Refunds →
          </Link>
        </div>
      )}

      {/* Back button & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3D8C6] pb-4">
        <Link
          href="/orders"
          className="text-xs font-semibold text-[#7A6A5A] hover:text-[#B9613F] flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Orders</span>
        </Link>

        <div className="flex items-center gap-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
              isCancelled
                ? "bg-red-100 text-red-800 border border-red-200"
                : "bg-[#7C8B6F]/20 text-[#627056] border border-[#7C8B6F]/30"
            }`}
          >
            {order.status}
          </span>
          {!isCancelled && (
            <button
              onClick={() => setCancelModalOpen(true)}
              className="px-3 py-1 bg-white border border-[#E3D8C6] text-xs font-semibold text-red-700 hover:bg-red-50 rounded-craft-sm transition-colors"
            >
              Cancel Order
            </button>
          )}
        </div>
      </div>

      {/* Header Info */}
      <div className="space-y-1">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Order {order.orderNumber}
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Placed on {formatDate(order.createdAt)} • Paid via {order.paymentMethod} (Cashfree Easy Split)
        </p>
      </div>

      {/* Cancellation Banner */}
      {isCancelled && (
        <div className="p-4 rounded-craft bg-red-50 border border-red-200 text-xs text-red-900 space-y-1">
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <span>Order Cancelled & Refund Initiated</span>
          </div>
          <p>
            Reason: {order.cancellationReason || "Customer requested before dispatch"}. A full refund of{" "}
            {formatPrice(order.totalAmount)} has been credited back to your original payment method.
            Seller split and platform commission have been reversed automatically.
          </p>
        </div>
      )}

      {/* ANIMATED MILESTONE TRACKER */}
      {!isCancelled && (
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 sm:p-8 space-y-6 shadow-craft">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728]">Artisan Dispatch Journey</h2>
            <div className="text-xs text-[#7A6A5A]">
              Carrier: <span className="font-semibold text-[#4A3728]">{order.carrierName}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative">
            {milestones.map((ms, idx) => (
              <div key={idx} className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-all ${
                    ms.done
                      ? "bg-[#7C8B6F] text-white border-[#7C8B6F]"
                      : "bg-[#ECE3D2] text-[#7A6A5A] border-[#E3D8C6]"
                  }`}
                >
                  {ms.done ? <CheckCircle2 className="w-5 h-5" /> : <span>{idx + 1}</span>}
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#4A3728] leading-tight">{ms.label}</p>
                  <p className="text-[10px] text-[#7A6A5A] mt-0.5">{ms.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#E3D8C6] flex flex-wrap items-center justify-between text-xs text-[#7A6A5A] gap-2">
            <span>Tracking Number: <strong className="font-mono text-[#4A3728]">{order.trackingNumber}</strong></span>
            <span>Speed Post Tracking API connected</span>
          </div>
        </div>
      )}

      {/* Artifacts Breakdown */}
      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-6">
        <h2 className="font-serif text-xl font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-3">
          Handcrafted Artifacts
        </h2>

        <div className="divide-y divide-[#E3D8C6]">
          {order.items.map((item: any) => (
            <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4 items-center">
              <img
                src={item.productImage}
                alt={item.productTitle}
                className="w-20 h-20 rounded-craft-sm object-cover border border-[#E3D8C6] shrink-0 bg-[#ECE3D2]"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <h3 className="font-serif text-base font-semibold text-[#4A3728]">
                  {item.productTitle}
                </h3>
                <p className="text-xs text-[#7A6A5A]">
                  Artisan Atelier: {item.storeName} • Qty: {item.quantity}
                </p>
                <div className="flex gap-4 text-[11px] pt-1">
                  <span className="text-[#7C8B6F] font-semibold">
                    Maker Direct Split (90%): {formatPrice(item.sellerAmount)}
                  </span>
                  <span className="text-[#7A6A5A]">
                    Platform Fee (10%): {formatPrice(item.platformCommission)}
                  </span>
                </div>

                {!isCancelled && (
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => setReviewItem(item)}
                      className="px-3 py-1 bg-white border border-[#E3D8C6] hover:border-[#B9613F] text-[11px] font-semibold text-[#4A3728] hover:text-[#B9613F] rounded-craft-sm flex items-center gap-1 transition-colors"
                    >
                      <Star className="w-3.5 h-3.5 text-[#B9613F]" />
                      <span>Review Artifact</span>
                    </button>
                    <button
                      onClick={() => setReturnItem(item)}
                      className="px-3 py-1 bg-white border border-[#E3D8C6] hover:border-red-300 text-[11px] font-semibold text-[#7A6A5A] hover:text-red-700 rounded-craft-sm flex items-center gap-1 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Return / Replace</span>
                    </button>
                  </div>
                )}
              </div>
              <span className="text-sm font-bold text-[#4A3728]">
                {formatPrice(item.totalPrice)}
              </span>
            </div>
          ))}
        </div>

        {/* Pricing Totals */}
        <div className="border-t border-[#E3D8C6] pt-4 space-y-2 text-xs">
          <div className="flex justify-between text-[#7A6A5A]">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-[#7A6A5A]">
            <span>Pan-India Insured Shipping</span>
            <span>{order.shippingFee === 0 ? "FREE" : formatPrice(order.shippingFee)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-[#4A3728] border-t border-[#E3D8C6] pt-2">
            <span>Total Paid</span>
            <span className="text-[#B9613F]">{formatPrice(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Shipping Address & Policies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-3">
          <h3 className="font-serif text-base font-semibold text-[#4A3728] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#B9613F]" />
            <span>Delivery Destination</span>
          </h3>
          <div className="text-xs text-[#7A6A5A] space-y-1">
            <p className="font-semibold text-[#4A3728]">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.phone}</p>
            <p>{order.shippingAddress.addressLine1}</p>
            {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
              {order.shippingAddress.postalCode}
            </p>
          </div>
        </div>

        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-3">
          <h3 className="font-serif text-base font-semibold text-[#4A3728] flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-[#7C8B6F]" />
            <span>Artisan Return & Refund Policy</span>
          </h3>
          <p className="text-xs text-[#7A6A5A] leading-relaxed">
            In accordance with {SITE_NAME} artisan protection policies, delivered items can be returned
            within 7 days if damaged during transit or noticeably disparate from description. Refunds
            are processed through Cashfree directly to your payment source.
          </p>
          <Link
            href="/policies/returns"
            className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] inline-block"
          >
            Read Returns Policy →
          </Link>
        </div>
      </div>

      {/* CANCELLATION MODAL */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-md w-full p-6 space-y-4 shadow-craft-modal">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <h3 className="font-serif text-lg font-semibold text-[#4A3728]">Cancel Order</h3>
              <button onClick={() => setCancelModalOpen(false)}>
                <X className="w-5 h-5 text-[#4A3728]" />
              </button>
            </div>

            <p className="text-xs text-[#7A6A5A]">
              Because this order has not yet been dispatched, you can cancel immediately for a 100% full
              refund.
            </p>

            <div className="space-y-2 text-xs">
              <label className="font-semibold block text-[#4A3728]">Reason for Cancellation</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
              >
                <option value="Customer requested cancellation">Changed my mind</option>
                <option value="Ordered duplicate by mistake">Ordered duplicate by mistake</option>
                <option value="Delivery address error">Need to change delivery address</option>
                <option value="Found alternative craft piece">Found alternative craft piece</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setCancelModalOpen(false)}
                className="px-4 py-2 border border-[#E3D8C6] rounded-craft text-xs font-semibold text-[#4A3728] hover:bg-[#F6F0E6]"
              >
                Keep Order
              </button>
              <button
                onClick={handleCancelOrder}
                className="px-5 py-2 bg-red-600 text-white rounded-craft text-xs font-semibold hover:bg-red-700"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REVIEW SUBMISSION MODAL */}
      {reviewItem && (
        <ReviewModal
          isOpen={!!reviewItem}
          onClose={() => setReviewItem(null)}
          productId={reviewItem.productId}
          productTitle={reviewItem.productTitle}
          productImage={reviewItem.productImage}
          storeId={reviewItem.storeId}
          storeName={reviewItem.storeName}
          onReviewSubmitted={() => {
            setToastMessage("Your verified review has been submitted to the craft archive.");
            setTimeout(() => setToastMessage(null), 3000);
          }}
        />
      )}

      {/* RETURN CLAIM MODAL */}
      {returnItem && (
        <ReturnRequestModal
          isOpen={!!returnItem}
          onClose={() => setReturnItem(null)}
          orderId={order.id}
          orderNumber={order.orderNumber}
          orderItemId={returnItem.id}
          productId={returnItem.productId}
          productTitle={returnItem.productTitle}
          productImage={returnItem.productImage}
          storeId={returnItem.storeId}
          storeName={returnItem.storeName}
          totalPrice={returnItem.totalPrice}
          sellerAmount={returnItem.sellerAmount}
          platformCommission={returnItem.platformCommission}
          customerName={order.shippingAddress?.fullName || order.customerName || "Patron"}
          onSubmitted={() => {
            setToastMessage("Return claim submitted. Track progress in My Returns & Refunds.");
            setTimeout(() => setToastMessage(null), 3500);
          }}
        />
      )}
    </div>
  );
}
