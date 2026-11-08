"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Truck,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import { SITE_NAME } from "@/config/site";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("hastkala_orders") || "[]");
      setOrders(stored);
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E3D8C6] pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">My Handcrafted Orders</h1>
          <p className="text-xs text-[#7A6A5A] mt-1">
            Real-time artisan progress, dispatch status, and returns management
          </p>
        </div>
        <Link
          href="/shop"
          className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334]"
        >
          Continue Shopping
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-12 text-center space-y-4">
          <Package className="w-12 h-12 text-[#7A6A5A]/50 mx-auto" />
          <h2 className="font-serif text-xl text-[#4A3728]">No Orders Placed Yet</h2>
          <p className="text-xs text-[#7A6A5A] max-w-sm mx-auto">
            You haven&apos;t placed any handcrafted orders yet. Browse our master artisan collections to
            support indigenous craft.
          </p>
          <Link
            href="/shop"
            className="inline-block px-5 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334]"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft overflow-hidden shadow-craft"
            >
              {/* Order Header */}
              <div className="bg-[#ECE3D2]/50 px-6 py-4 border-b border-[#E3D8C6] flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                  <div>
                    <span className="text-[#7A6A5A] block text-[10px] uppercase font-bold">
                      Order Placed
                    </span>
                    <span className="font-semibold text-[#4A3728]">
                      {formatDate(order.createdAt)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#7A6A5A] block text-[10px] uppercase font-bold">
                      Order Number
                    </span>
                    <span className="font-mono font-semibold text-[#4A3728]">
                      {order.orderNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#7A6A5A] block text-[10px] uppercase font-bold">
                      Total Amount
                    </span>
                    <span className="font-semibold text-[#4A3728]">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#7C8B6F]/20 text-[#627056] text-[11px] font-semibold border border-[#7C8B6F]/30 uppercase">
                    {order.status}
                  </span>
                  <Link
                    href={`/orders/${order.id}`}
                    className="px-3 py-1.5 bg-[#B9613F] text-white rounded-craft-sm text-xs font-semibold hover:bg-[#A35334] transition-colors flex items-center gap-1"
                  >
                    <span>Track Order</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Order Items List */}
              <div className="p-6 divide-y divide-[#E3D8C6]">
                {order.items.map((item: any) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4 items-center">
                    <img
                      src={item.productImage}
                      alt={item.productTitle}
                      className="w-16 h-16 rounded-craft-sm object-cover border border-[#E3D8C6] shrink-0 bg-[#ECE3D2]"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-base font-semibold text-[#4A3728] truncate">
                        {item.productTitle}
                      </h3>
                      <p className="text-xs text-[#7A6A5A]">
                        Atelier: {item.storeName} • Quantity: {item.quantity}
                      </p>
                      <p className="text-[11px] text-[#7C8B6F] font-semibold mt-0.5">
                        Direct Artisan Allocation: {formatPrice(item.sellerAmount)}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#4A3728]">
                      {formatPrice(item.totalPrice)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
