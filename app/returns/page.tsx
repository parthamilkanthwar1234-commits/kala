"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ShieldCheck,
  ChevronRight,
  Package,
} from "lucide-react";
import { ReturnRequest } from "@/lib/db/types";
import { MOCK_RETURN_REQUESTS } from "@/lib/db/mock-data";
import { formatPrice, formatDate } from "@/lib/utils";

export default function PatronReturnsPage() {
  const [claims, setClaims] = useState<ReturnRequest[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("hastkala_returns");
      if (stored) {
        setClaims(JSON.parse(stored));
      } else {
        localStorage.setItem("hastkala_returns", JSON.stringify(MOCK_RETURN_REQUESTS));
        setClaims(MOCK_RETURN_REQUESTS);
      }
    } catch {
      setClaims(MOCK_RETURN_REQUESTS);
    }
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Breadcrumb / Nav */}
      <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-4">
        <Link
          href="/orders"
          className="text-xs font-semibold text-[#7A6A5A] hover:text-[#B9613F] flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Orders</span>
        </Link>
        <Link
          href="/policies/returns"
          className="text-xs font-semibold text-[#B9613F] hover:underline"
        >
          View 7-Day Return Policy
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B9613F]">
          Patron Resolution Center
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          My Returns & Refunds
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Track transit damage claims, artisan replacements, and Cashfree payment refunds.
        </p>
      </div>

      {claims.length === 0 ? (
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-12 text-center space-y-4">
          <RotateCcw className="w-12 h-12 text-[#7C8B6F] mx-auto" />
          <h3 className="font-serif text-xl text-[#4A3728]">No Active Return Claims</h3>
          <p className="text-xs text-[#7A6A5A] max-w-sm mx-auto">
            All your handcrafted artifacts have been delivered in pristine condition. If you ever encounter damaged packaging, raise a claim directly from your order page.
          </p>
          <Link
            href="/orders"
            className="inline-block px-5 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] transition-colors"
          >
            Go to My Orders
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {claims.map((claim) => (
            <div
              key={claim.id}
              className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-5 shadow-craft"
            >
              {/* Claim Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E3D8C6] pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-base font-semibold text-[#4A3728]">
                      Claim #{claim.id}
                    </span>
                    <span className="text-xs text-[#7A6A5A]">
                      • Order {claim.orderNumber}
                    </span>
                    <span className="text-xs text-[#7A6A5A]">
                      • Filed on {formatDate(claim.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs text-[#7A6A5A]">
                    Artisan Atelier: <strong className="text-[#4A3728]">{claim.storeName}</strong>
                  </p>
                </div>

                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                      claim.status === "refund_processed" || claim.status === "approved"
                        ? "bg-[#7C8B6F]/20 text-[#627056] border border-[#7C8B6F]/30"
                        : claim.status === "replacement_approved"
                        ? "bg-blue-100 text-blue-900 border border-blue-200"
                        : claim.status === "pending_artisan_review"
                        ? "bg-amber-100 text-amber-900 border border-amber-300"
                        : "bg-red-100 text-red-900 border border-red-200"
                    }`}
                  >
                    {claim.status.replace(/_/g, " ")}
                  </span>
                </div>
              </div>

              {/* Artifact details */}
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <img
                  src={claim.productImage}
                  alt={claim.productTitle}
                  className="w-20 h-20 rounded-craft-sm object-cover border border-[#E3D8C6] bg-[#ECE3D2] shrink-0"
                />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h3 className="font-serif text-base font-semibold text-[#4A3728]">
                    {claim.productTitle}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-xs text-[#7A6A5A]">
                    <span>
                      Reason: <strong className="text-[#4A3728]">{claim.reason.replace(/_/g, " ")}</strong>
                    </span>
                    <span>
                      Resolution Requested:{" "}
                      <strong className="text-[#B9613F] uppercase">{claim.requestedAction}</strong>
                    </span>
                    <span>
                      Refund Total:{" "}
                      <strong className="text-[#4A3728]">{formatPrice(claim.refundAmount)}</strong>
                    </span>
                  </div>

                  <p className="text-xs text-[#7A6A5A] italic bg-white p-3 rounded-craft border border-[#E3D8C6]">
                    &quot;{claim.detailedNote}&quot;
                  </p>
                </div>
              </div>

              {/* Atelier response */}
              {claim.sellerResponseNote && (
                <div className="p-4 rounded-craft bg-[#7C8B6F]/10 border border-[#7C8B6F]/30 text-xs space-y-1 text-[#4A3728]">
                  <div className="flex items-center gap-1.5 font-semibold text-[#627056]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Response from {claim.storeName}:</span>
                  </div>
                  <p className="text-[#7A6A5A] leading-relaxed">{claim.sellerResponseNote}</p>
                </div>
              )}

              {/* Cashfree Refund Status */}
              {claim.status === "refund_processed" && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-craft text-xs text-emerald-900 space-y-1">
                  <div className="flex items-center gap-2 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Cashfree Gateway Refund Successful</span>
                  </div>
                  <p className="text-[11px] text-emerald-800">
                    A full refund of {formatPrice(claim.refundAmount)} was credited to your original payment source. Depending on your bank or UPI provider, it reflects within 2 to 4 business hours.
                  </p>
                </div>
              )}

              {/* Link back to order */}
              <div className="flex items-center justify-between pt-2 border-t border-[#E3D8C6] text-xs">
                <Link
                  href={`/orders/${claim.orderId}`}
                  className="font-semibold text-[#B9613F] hover:underline flex items-center gap-1"
                >
                  <span>View Original Order Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[#7A6A5A]">Cashfree Easy Split Protection</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
