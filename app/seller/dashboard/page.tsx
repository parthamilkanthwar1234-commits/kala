"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Banknote,
  Package,
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle2,
  ChevronRight,
  Plus,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { SellerNav } from "@/components/seller/SellerNav";
import { formatPrice, formatDate } from "@/lib/utils";

export default function SellerDashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("hastkala_orders") || "[]");
      setOrders(stored);
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Compute stats
  const totalSales = 148500 + orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0);
  const netEarnings = Math.round(totalSales * 0.9);
  const platformFee = Math.round(totalSales * 0.1);
  const activeOrdersCount = 4 + orders.filter((o) => o.status !== "delivered" && o.status !== "cancelled").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title Bar */}
      <div className="border-b border-[#E3D8C6] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            Artisan Atelier Portal
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Master Artisan Dashboard
          </h1>
        </div>

        <Link
          href="/seller/products"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Handcrafted Piece</span>
        </Link>
      </div>

      {/* Main Layout: Nav Sidebar + Dashboard Content */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <SellerNav />

        <div className="flex-1 space-y-8 w-full">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Net Artisan Payout (90%) */}
            <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-2 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#7A6A5A]">
                <span>Artisan Direct Share (90%)</span>
                <span className="p-1.5 rounded-full bg-[#7C8B6F]/15 text-[#7C8B6F]">
                  <Banknote className="w-4 h-4" />
                </span>
              </div>
              <p className="font-serif text-3xl font-bold text-[#4A3728]">
                {formatPrice(netEarnings)}
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-[#7C8B6F] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Cashfree Easy Split Verified</span>
              </div>
            </div>

            {/* Gross Order Volume */}
            <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-2 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#7A6A5A]">
                <span>Gross Marketplace Volume</span>
                <span className="p-1.5 rounded-full bg-[#B9613F]/15 text-[#B9613F]">
                  <TrendingUp className="w-4 h-4" />
                </span>
              </div>
              <p className="font-serif text-3xl font-bold text-[#4A3728]">
                {formatPrice(totalSales)}
              </p>
              <p className="text-[11px] text-[#7A6A5A]">
                Platform fee deducted: {formatPrice(platformFee)} (10%)
              </p>
            </div>

            {/* Active Crafting Orders */}
            <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-2 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#7A6A5A]">
                <span>Active Crafting & Dispatches</span>
                <span className="p-1.5 rounded-full bg-[#ECE3D2] text-[#4A3728]">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </div>
              <p className="font-serif text-3xl font-bold text-[#4A3728]">
                {activeOrdersCount}
              </p>
              <p className="text-[11px] text-[#7A6A5A]">
                2 ready for India Post dispatch
              </p>
            </div>
          </div>

          {/* Recent Orders Fulfilment Queue */}
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <div className="space-y-0.5">
                <h3 className="font-serif text-xl font-semibold text-[#4A3728]">
                  Orders Awaiting Artisan Dispatch
                </h3>
                <p className="text-xs text-[#7A6A5A]">
                  Prepare and package according to insured handmade standards.
                </p>
              </div>
              <Link
                href="/seller/orders"
                className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1"
              >
                <span>View all orders</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E3D8C6] text-[#7A6A5A] uppercase text-[10px] tracking-wider">
                    <th className="py-2.5">Order Ref</th>
                    <th className="py-2.5">Artifact</th>
                    <th className="py-2.5">Patron</th>
                    <th className="py-2.5">Your Payout (90%)</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3D8C6]/60">
                  <tr className="hover:bg-white/60 transition-colors">
                    <td className="py-3 font-mono font-bold text-[#4A3728]">HAST-9842-102</td>
                    <td className="py-3 font-medium">Handloom Modal Silk Ajrakh Saree</td>
                    <td className="py-3 text-[#7A6A5A]">Arundhati Varma (Bengaluru)</td>
                    <td className="py-3 font-semibold text-[#7C8B6F]">{formatPrice(4365)}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-semibold">
                        In Crafting
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href="/seller/orders"
                        className="px-2.5 py-1 bg-[#B9613F] text-white rounded-craft-sm text-[11px] font-semibold hover:bg-[#A35334]"
                      >
                        Dispatch
                      </Link>
                    </td>
                  </tr>

                  <tr className="hover:bg-white/60 transition-colors">
                    <td className="py-3 font-mono font-bold text-[#4A3728]">HAST-8714-309</td>
                    <td className="py-3 font-medium">Pure Mashru Silk Ajrakh Dupatta</td>
                    <td className="py-3 text-[#7A6A5A]">Vikramaditya Rao (Mumbai)</td>
                    <td className="py-3 font-semibold text-[#7C8B6F]">{formatPrice(2160)}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-semibold">
                        Confirmed
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href="/seller/orders"
                        className="px-2.5 py-1 bg-[#B9613F] text-white rounded-craft-sm text-[11px] font-semibold hover:bg-[#A35334]"
                      >
                        Dispatch
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/seller/customisations"
              className="p-5 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft hover:border-[#B9613F] transition-all flex items-center justify-between group"
            >
              <div>
                <p className="font-serif text-base font-semibold text-[#4A3728] group-hover:text-[#B9613F] transition-colors">
                  Bespoke Customisations Queue (1 Pending)
                </p>
                <p className="text-xs text-[#7A6A5A] mt-0.5">
                  Review custom sizing inquiries and provide price quotes.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#B9613F] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/seller/payouts"
              className="p-5 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft hover:border-[#B9613F] transition-all flex items-center justify-between group"
            >
              <div>
                <p className="font-serif text-base font-semibold text-[#4A3728] group-hover:text-[#B9613F] transition-colors">
                  Cashfree Easy Split Ledger
                </p>
                <p className="text-xs text-[#7A6A5A] mt-0.5">
                  Detailed settlements ledger with 10% platform fee receipts.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#B9613F] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
