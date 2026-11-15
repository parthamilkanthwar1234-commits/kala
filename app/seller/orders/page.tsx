"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Truck,
  CheckCircle2,
  Clock,
  Package,
  Search,
  Filter,
  X,
  ExternalLink,
} from "lucide-react";
import { SellerNav } from "@/components/seller/SellerNav";
import { formatPrice, formatDate } from "@/lib/utils";

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [dispatchModalOpen, setDispatchModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [carrierName, setCarrierName] = useState("India Post Speed Post");
  const [trackingNumber, setTrackingNumber] = useState("");

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("hastkala_orders") || "[]");
      // If none, provide mock orders for this artisan
      if (stored.length === 0) {
        const mockOrders = [
          {
            id: "ord_001",
            orderNumber: "HAST-9842-102",
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            status: "crafting",
            shippingAddress: {
              fullName: "Arundhati Varma",
              city: "Bengaluru",
              state: "Karnataka",
              postalCode: "560038",
              addressLine1: "Flat 402, Magnolia Enclave",
            },
            items: [
              {
                id: "it_001",
                productTitle: "Handloom Modal Silk Ajrakh Saree",
                productImage: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=300&q=80",
                quantity: 1,
                unitPrice: 4850,
                totalPrice: 4850,
                sellerAmount: 4365,
                platformCommission: 485,
              },
            ],
            carrierName: "India Post Speed Post",
            trackingNumber: "EXP-IN-728192",
          },
          {
            id: "ord_002",
            orderNumber: "HAST-8714-309",
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            status: "confirmed",
            shippingAddress: {
              fullName: "Vikramaditya Rao",
              city: "Mumbai",
              state: "Maharashtra",
              postalCode: "400050",
              addressLine1: "14 Perry Cross Road, Bandra",
            },
            items: [
              {
                id: "it_002",
                productTitle: "Pure Mashru Silk Ajrakh Dupatta",
                productImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80",
                quantity: 1,
                unitPrice: 2400,
                totalPrice: 2400,
                sellerAmount: 2160,
                platformCommission: 240,
              },
            ],
            carrierName: "Delhivery Artisan Express",
            trackingNumber: "DEL-IN-392817",
          },
        ];
        setOrders(mockOrders);
        localStorage.setItem("hastkala_orders", JSON.stringify(mockOrders));
      } else {
        setOrders(stored);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const updateOrderStatus = (orderId: string, newStatus: string, carrier?: string, tracking?: string) => {
    const updated = orders.map((o) =>
      o.id === orderId
        ? {
            ...o,
            status: newStatus,
            carrierName: carrier || o.carrierName,
            trackingNumber: tracking || o.trackingNumber,
          }
        : o
    );
    setOrders(updated);
    try {
      localStorage.setItem("hastkala_orders", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenDispatchModal = (orderId: string) => {
    setSelectedOrderId(orderId);
    setTrackingNumber(`EXP-IN-${Math.floor(100000 + Math.random() * 900000)}`);
    setDispatchModalOpen(true);
  };

  const handleConfirmDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOrderId) {
      updateOrderStatus(selectedOrderId, "shipped", carrierName, trackingNumber);
      setDispatchModalOpen(false);
      setSelectedOrderId(null);
    }
  };

  const filteredOrders = orders.filter((o) =>
    filterStatus === "all" ? true : o.status === filterStatus
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="border-b border-[#E3D8C6] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            Fulfilment & Dispatch
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Orders & Artisan Logistics
          </h1>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <SellerNav />

        <div className="flex-1 space-y-6 w-full">
          {/* Status Filter Tabs */}
          <div className="flex bg-[#ECE3D2] p-1 rounded-craft text-xs font-semibold overflow-x-auto">
            {["all", "confirmed", "crafting", "shipped", "delivered"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`py-2 px-4 rounded-craft-sm transition-all whitespace-nowrap capitalize ${
                  filterStatus === st
                    ? "bg-[#FBF8F2] text-[#4A3728] shadow-sm"
                    : "text-[#7A6A5A] hover:text-[#4A3728]"
                }`}
              >
                {st === "all" ? "All Orders" : st}
              </button>
            ))}
          </div>

          {/* Orders List */}
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="p-8 text-center bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] space-y-2">
                <ShoppingBag className="w-8 h-8 text-[#7A6A5A]/50 mx-auto" />
                <p className="font-serif text-lg text-[#4A3728]">No orders matching this status</p>
              </div>
            ) : (
              filteredOrders.map((order) => {
                const item = order.items?.[0] || {};
                const sellerShare = item.sellerAmount || Math.round((order.totalAmount || 0) * 0.9);

                return (
                  <div
                    key={order.id}
                    className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3D8C6] pb-3 text-xs">
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-[#7A6A5A] uppercase font-bold">Order Ref:</span>
                        <p className="font-mono font-bold text-[#4A3728]">{order.orderNumber}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-[#7A6A5A] uppercase font-bold">Placed On:</span>
                        <p className="font-medium text-[#4A3728]">{formatDate(order.createdAt)}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-[#7C8B6F] uppercase font-bold">Artisan Share (90%):</span>
                        <p className="font-bold text-[#7C8B6F]">{formatPrice(sellerShare)}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full uppercase font-bold text-[10px] bg-[#7C8B6F]/20 text-[#627056] border border-[#7C8B6F]/30">
                        {order.status}
                      </span>
                    </div>

                    {/* Order Item & Patron Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="flex gap-3 items-center">
                        <img
                          src={item.productImage || "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=200&q=80"}
                          alt=""
                          className="w-16 h-16 rounded-craft-sm object-cover border border-[#E3D8C6] shrink-0 bg-[#ECE3D2]"
                        />
                        <div>
                          <p className="font-serif font-semibold text-sm text-[#4A3728]">
                            {item.productTitle}
                          </p>
                          <p className="text-[#7A6A5A]">Quantity: {item.quantity || 1}</p>
                          <p className="text-[#7A6A5A]">Order Total: {formatPrice(item.totalPrice || order.totalAmount)}</p>
                        </div>
                      </div>

                      <div className="bg-white p-3 rounded-craft border border-[#E3D8C6] space-y-1">
                        <p className="font-semibold text-[#4A3728]">Delivery Destination:</p>
                        <p className="text-[#7A6A5A]">
                          {order.shippingAddress?.fullName} ({order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.postalCode})
                        </p>
                        {order.trackingNumber && (
                          <p className="text-[11px] text-[#7C8B6F] font-mono">
                            Tracking: {order.carrierName} ({order.trackingNumber})
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Status Update Actions */}
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3D8C6]/50">
                      <Link
                        href={`/orders/${order.id}`}
                        target="_blank"
                        className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1"
                      >
                        <span>View Public Tracking</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      <div className="flex gap-2">
                        {order.status === "confirmed" && (
                          <button
                            onClick={() => updateOrderStatus(order.id, "crafting")}
                            className="px-3 py-1.5 bg-[#4A3728] text-white rounded-craft-sm text-xs font-semibold hover:bg-[#35261B]"
                          >
                            Mark &quot;In Crafting&quot;
                          </button>
                        )}
                        {(order.status === "confirmed" || order.status === "crafting") && (
                          <button
                            onClick={() => handleOpenDispatchModal(order.id)}
                            className="px-3.5 py-1.5 bg-[#B9613F] text-white rounded-craft-sm text-xs font-semibold hover:bg-[#A35334]"
                          >
                            Ship with Tracking
                          </button>
                        )}
                        {order.status === "shipped" && (
                          <button
                            onClick={() => updateOrderStatus(order.id, "delivered")}
                            className="px-3.5 py-1.5 bg-[#7C8B6F] text-white rounded-craft-sm text-xs font-semibold hover:bg-[#627056]"
                          >
                            Mark &quot;Delivered&quot;
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* DISPATCH WITH TRACKING MODAL */}
      {dispatchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-md w-full p-6 space-y-4 shadow-craft-modal">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <h3 className="font-serif text-lg font-semibold text-[#4A3728]">
                Insured Dispatch & Tracking
              </h3>
              <button onClick={() => setDispatchModalOpen(false)}>
                <X className="w-5 h-5 text-[#4A3728]" />
              </button>
            </div>

            <form onSubmit={handleConfirmDispatch} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Logistics Partner</label>
                <select
                  value={carrierName}
                  onChange={(e) => setCarrierName(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                >
                  <option value="India Post Speed Post">India Post Speed Post</option>
                  <option value="Delhivery Artisan Express">Delhivery Artisan Express</option>
                  <option value="BlueDart Air Insured">BlueDart Air Insured</option>
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Consignment Tracking Number</label>
                <input
                  required
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft font-mono text-[#4A3728]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDispatchModalOpen(false)}
                  className="px-4 py-2 border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334]"
                >
                  Confirm Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
