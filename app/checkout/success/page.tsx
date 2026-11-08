"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Package,
  Printer,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  MapPin,
  Calendar,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { SITE_NAME } from "@/config/site";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    try {
      const orders = JSON.parse(localStorage.getItem("hastkala_orders") || "[]");
      if (orderId) {
        const found = orders.find((o: any) => o.id === orderId);
        if (found) setOrder(found);
        else if (orders.length > 0) setOrder(orders[0]);
      } else if (orders.length > 0) {
        setOrder(orders[0]);
      }
    } catch (e) {
      console.error(e);
    }
  }, [orderId]);

  const handlePrintInvoice = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Success Hero */}
      <div className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-8 sm:p-12 text-center space-y-4 shadow-craft">
        <div className="w-16 h-16 bg-[#7C8B6F]/20 text-[#7C8B6F] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            Payment Authorized via Cashfree Easy Split
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A3728]">
            Namaste! Your Handcrafted Order is Placed
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-[#7A6A5A] max-w-xl mx-auto leading-relaxed">
          The artisans have been notified and are preparing your authentic pieces. Your payment has been
          safely escrowed and allocated per the transparent 90% direct artisan split.
        </p>

        {order && (
          <div className="inline-block px-4 py-2 bg-[#ECE3D2] rounded-craft text-xs font-mono font-bold text-[#4A3728] mt-2">
            Order Reference: {order.orderNumber}
          </div>
        )}
      </div>

      {order && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="md:col-span-2 bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-6 space-y-6">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-3">
              Artifacts in this Dispatch
            </h2>

            <div className="divide-y divide-[#E3D8C6]">
              {order.items.map((it: any) => (
                <div key={it.id} className="py-4 flex gap-4 items-center">
                  <img
                    src={it.productImage}
                    alt={it.productTitle}
                    className="w-16 h-16 rounded-craft-sm object-cover border border-[#E3D8C6] bg-[#ECE3D2]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#4A3728] truncate">
                      {it.productTitle}
                    </p>
                    <p className="text-[11px] text-[#7A6A5A]">
                      Maker: {it.storeName} • Qty: {it.quantity}
                    </p>
                    <p className="text-[10px] text-[#7C8B6F] font-semibold mt-0.5">
                      Direct Artisan Allocation: {formatPrice(it.sellerAmount)}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#4A3728]">
                    {formatPrice(it.totalPrice)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E3D8C6] pt-4 flex justify-between text-sm font-bold text-[#4A3728]">
              <span>Total Paid</span>
              <span className="text-[#B9613F]">{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          {/* Shipping & Delivery Card */}
          <div className="space-y-6">
            <div className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-6 space-y-4">
              <h3 className="font-serif text-base font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-2 flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#B9613F]" />
                <span>Delivery & Tracking</span>
              </h3>

              <div className="text-xs space-y-2 text-[#7A6A5A]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#B9613F] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#4A3728]">{order.shippingAddress.fullName}</p>
                    <p>{order.shippingAddress.addressLine1}</p>
                    <p>
                      {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
                      {order.shippingAddress.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 pt-2 border-t border-[#E3D8C6]/50">
                  <Calendar className="w-3.5 h-3.5 text-[#7C8B6F] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#4A3728]">Estimated Dispatch</p>
                    <p>Within 2–4 business days via {order.carrierName}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-[10px] uppercase font-bold text-[#7A6A5A]">Tracking Code:</span>
                  <p className="font-mono text-xs font-semibold text-[#4A3728]">
                    {order.trackingNumber}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handlePrintInvoice}
                className="w-full py-2.5 px-4 bg-white border border-[#E3D8C6] rounded-craft text-xs font-semibold text-[#4A3728] hover:bg-[#F6F0E6] flex items-center justify-center gap-2 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print GST Invoice</span>
              </button>

              <Link
                href="/orders"
                className="w-full py-2.5 px-4 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] flex items-center justify-center gap-2 transition-colors shadow-craft"
              >
                <span>Track in My Orders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-16 text-center font-serif">Verifying transaction...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
