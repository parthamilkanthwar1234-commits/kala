"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Camera,
  X,
  FileText,
  HelpCircle,
} from "lucide-react";
import SellerNav from "@/components/seller/SellerNav";
import { MOCK_RETURN_REQUESTS } from "@/lib/db/mock-data";
import { ReturnRequest, ReturnStatus } from "@/lib/db/types";
import { formatPrice, formatDate } from "@/lib/utils";

export default function SellerReturnsPage() {
  const [returns, setReturns] = useState<ReturnRequest[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "pending" | "resolved" | "disputed">("all");
  const [selectedClaim, setSelectedClaim] = useState<ReturnRequest | null>(null);
  const [contestModalOpen, setContestModalOpen] = useState(false);
  const [artisanNote, setArtisanNote] = useState("");
  const [successToast, setSuccessToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("hastkala_returns");
      if (stored) {
        setReturns(JSON.parse(stored));
      } else {
        localStorage.setItem("hastkala_returns", JSON.stringify(MOCK_RETURN_REQUESTS));
        setReturns(MOCK_RETURN_REQUESTS);
      }
    } catch {
      setReturns(MOCK_RETURN_REQUESTS);
    }
  }, []);

  const saveReturns = (updated: ReturnRequest[]) => {
    setReturns(updated);
    try {
      localStorage.setItem("hastkala_returns", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleApproveRefund = (claimId: string) => {
    const updated = returns.map((c) =>
      c.id === claimId
        ? {
            ...c,
            status: "refund_processed" as ReturnStatus,
            sellerResponseNote: "Artisan approved Cashfree refund. Payout split reversed automatically.",
            updatedAt: new Date().toISOString(),
          }
        : c
    );
    saveReturns(updated);
    triggerToast("Refund approved! Cashfree reversed the 90% vendor split & 10% platform fee.");
  };

  const handleApproveReplacement = (claimId: string) => {
    const updated = returns.map((c) =>
      c.id === claimId
        ? {
            ...c,
            status: "replacement_approved" as ReturnStatus,
            sellerResponseNote: "Artisan agreed to dispatch an identical handcrafted replacement piece.",
            updatedAt: new Date().toISOString(),
          }
        : c
    );
    saveReturns(updated);
    triggerToast("Replacement approved. Please pack and ship the replacement artifact.");
  };

  const handleContestClaim = () => {
    if (!selectedClaim) return;
    const updated = returns.map((c) =>
      c.id === selectedClaim.id
        ? {
            ...c,
            status: "disputed" as ReturnStatus,
            sellerResponseNote: artisanNote || "Artisan contested the transit damage claim. Awaiting admin mediation.",
            adminMediationNote: "Under review by Hastkala Craft Integrity Committee.",
            updatedAt: new Date().toISOString(),
          }
        : c
    );
    saveReturns(updated);
    setContestModalOpen(false);
    setSelectedClaim(null);
    setArtisanNote("");
    triggerToast("Claim escalated to Hastkala Admin Mediation team.");
  };

  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const filteredReturns = returns.filter((r) => {
    if (activeTab === "pending") return r.status === "pending_artisan_review";
    if (activeTab === "resolved")
      return r.status === "approved" || r.status === "refund_processed" || r.status === "replacement_approved";
    if (activeTab === "disputed") return r.status === "disputed";
    return true;
  });

  const pendingCount = returns.filter((r) => r.status === "pending_artisan_review").length;
  const resolvedCount = returns.filter(
    (r) => r.status === "approved" || r.status === "refund_processed" || r.status === "replacement_approved"
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <SellerNav />

      {/* Toast Notification */}
      {successToast && (
        <div className="p-4 bg-[#7C8B6F]/20 border border-[#7C8B6F] text-[#4A3728] rounded-craft text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-[#7C8B6F] shrink-0" />
          <span className="font-semibold">{successToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3D8C6] pb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B9613F]">
            Patron Care & Guarantee
          </span>
          <h1 className="font-serif text-3xl font-semibold text-[#4A3728]">
            Returns & Disputes Management
          </h1>
          <p className="text-xs text-[#7A6A5A] mt-1">
            Review patron claims, inspect transit evidence photos, and authorize Cashfree Easy Split refund reversals.
          </p>
        </div>

        <div className="p-3 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft text-xs text-[#4A3728] flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#B9613F]/15 flex items-center justify-center text-[#B9613F]">
            <RotateCcw className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-xs">{pendingCount} Action Required</p>
            <p className="text-[10px] text-[#7A6A5A]">Cashfree auto-lock: 48h turnaround</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E3D8C6] pb-2 text-xs">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-craft font-semibold transition-colors ${
            activeTab === "all"
              ? "bg-[#B9613F] text-white"
              : "bg-[#FBF8F2] text-[#7A6A5A] hover:bg-[#ECE3D2]"
          }`}
        >
          All Claims ({returns.length})
        </button>
        <button
          onClick={() => setActiveTab("pending")}
          className={`px-4 py-2 rounded-craft font-semibold transition-colors relative ${
            activeTab === "pending"
              ? "bg-[#B9613F] text-white"
              : "bg-[#FBF8F2] text-[#7A6A5A] hover:bg-[#ECE3D2]"
          }`}
        >
          Pending Review ({pendingCount})
          {pendingCount > 0 && (
            <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[9px]">
              {pendingCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("resolved")}
          className={`px-4 py-2 rounded-craft font-semibold transition-colors ${
            activeTab === "resolved"
              ? "bg-[#B9613F] text-white"
              : "bg-[#FBF8F2] text-[#7A6A5A] hover:bg-[#ECE3D2]"
          }`}
        >
          Resolved / Refunded ({resolvedCount})
        </button>
        <button
          onClick={() => setActiveTab("disputed")}
          className={`px-4 py-2 rounded-craft font-semibold transition-colors ${
            activeTab === "disputed"
              ? "bg-[#B9613F] text-white"
              : "bg-[#FBF8F2] text-[#7A6A5A] hover:bg-[#ECE3D2]"
          }`}
        >
          Under Mediation ({returns.filter((r) => r.status === "disputed").length})
        </button>
      </div>

      {/* Claims List */}
      {filteredReturns.length === 0 ? (
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-12 text-center space-y-3">
          <RotateCcw className="w-10 h-10 text-[#7C8B6F] mx-auto" />
          <h3 className="font-serif text-lg text-[#4A3728]">No Claims Found</h3>
          <p className="text-xs text-[#7A6A5A]">
            No returns or disputes match this filter. Handcrafted pieces delivered safely!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReturns.map((claim) => (
            <div
              key={claim.id}
              className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-5 shadow-craft"
            >
              {/* Header Info */}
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
                      • {formatDate(claim.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs text-[#7A6A5A]">
                    Patron: <strong className="text-[#4A3728]">{claim.customerName}</strong> ({claim.customerPhone})
                  </p>
                </div>

                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                      claim.status === "pending_artisan_review"
                        ? "bg-amber-100 text-amber-900 border border-amber-300"
                        : claim.status === "refund_processed" || claim.status === "approved"
                        ? "bg-[#7C8B6F]/20 text-[#627056] border border-[#7C8B6F]/30"
                        : claim.status === "replacement_approved"
                        ? "bg-blue-100 text-blue-900 border border-blue-200"
                        : "bg-red-100 text-red-900 border border-red-200"
                    }`}
                  >
                    {claim.status.replace(/_/g, " ")}
                  </span>
                </div>
              </div>

              {/* Artifact & Reason Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Product Detail */}
                <div className="flex gap-4 items-start">
                  <img
                    src={claim.productImage}
                    alt={claim.productTitle}
                    className="w-18 h-18 sm:w-20 sm:h-20 rounded-craft-sm object-cover border border-[#E3D8C6] bg-[#ECE3D2] shrink-0"
                  />
                  <div className="space-y-1">
                    <h4 className="font-serif text-sm font-semibold text-[#4A3728] leading-tight">
                      {claim.productTitle}
                    </h4>
                    <p className="text-xs text-[#7A6A5A]">
                      Action Requested:{" "}
                      <span className="font-semibold text-[#B9613F] uppercase">
                        {claim.requestedAction}
                      </span>
                    </p>
                    <p className="text-xs font-semibold text-[#4A3728]">
                      Total: {formatPrice(claim.refundAmount)}
                    </p>
                  </div>
                </div>

                {/* Patron Statement & Photos */}
                <div className="space-y-2 md:col-span-2 bg-white p-4 rounded-craft border border-[#E3D8C6]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#4A3728] flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#B9613F]" />
                      Reason: {claim.reason.replace(/_/g, " ")}
                    </span>
                    <span className="text-[10px] text-[#7A6A5A]">
                      Evidence attached ({claim.evidenceImages.length} photo)
                    </span>
                  </div>

                  <p className="text-xs text-[#7A6A5A] italic leading-relaxed">
                    &quot;{claim.detailedNote}&quot;
                  </p>

                  {/* Photo Evidence Thumbnails */}
                  <div className="flex items-center gap-3 pt-2">
                    {claim.evidenceImages.map((img, idx) => (
                      <a
                        key={idx}
                        href={img}
                        target="_blank"
                        rel="noreferrer"
                        className="group relative block w-14 h-14 rounded-craft-sm overflow-hidden border border-[#E3D8C6]"
                      >
                        <img
                          src={img}
                          alt="Transit damage evidence"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] transition-opacity">
                          View
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Financial Ledger Reversal Details */}
              <div className="bg-[#ECE3D2]/40 rounded-craft p-3 border border-[#E3D8C6] flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-4 text-[#7A6A5A]">
                  <span>
                    Patron Refund: <strong className="text-[#4A3728]">{formatPrice(claim.refundAmount)}</strong>
                  </span>
                  <span>
                    Artisan Share Reversal (90%):{" "}
                    <strong className="text-red-700">-{formatPrice(claim.sellerSplitReversal)}</strong>
                  </span>
                  <span>
                    Hastkala Commission Reversal (10%):{" "}
                    <strong className="text-[#7A6A5A]">-{formatPrice(claim.platformFeeReversal)}</strong>
                  </span>
                </div>
                <div className="text-[11px] text-[#7C8B6F] font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Settlement Reversal Protected via Cashfree</span>
                </div>
              </div>

              {/* Responses or Actions */}
              {claim.sellerResponseNote && (
                <div className="p-3 bg-white border border-[#E3D8C6] rounded-craft text-xs space-y-1">
                  <p className="font-semibold text-[#4A3728]">Artisan Atelier Response:</p>
                  <p className="text-[#7A6A5A]">{claim.sellerResponseNote}</p>
                  {claim.adminMediationNote && (
                    <p className="text-[11px] text-[#B9613F] font-semibold mt-1">
                      Platform Note: {claim.adminMediationNote}
                    </p>
                  )}
                </div>
              )}

              {claim.status === "pending_artisan_review" && (
                <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#E3D8C6]">
                  <button
                    onClick={() => {
                      setSelectedClaim(claim);
                      setContestModalOpen(true);
                    }}
                    className="px-4 py-2 border border-red-300 text-red-700 bg-white hover:bg-red-50 rounded-craft text-xs font-semibold transition-colors"
                  >
                    Contest Claim (Mediation)
                  </button>

                  {claim.requestedAction === "replacement" && (
                    <button
                      onClick={() => handleApproveReplacement(claim.id)}
                      className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-craft text-xs font-semibold transition-colors"
                    >
                      Offer Handcrafted Replacement
                    </button>
                  )}

                  <button
                    onClick={() => handleApproveRefund(claim.id)}
                    className="px-5 py-2 bg-[#B9613F] hover:bg-[#A35334] text-white rounded-craft text-xs font-semibold transition-colors"
                  >
                    Approve Cashfree Full Refund
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* CONTEST CLAIM MODAL */}
      {contestModalOpen && selectedClaim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-md w-full p-6 space-y-4 shadow-craft-modal">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <h3 className="font-serif text-lg font-semibold text-[#4A3728]">
                Contest Return Claim
              </h3>
              <button onClick={() => setContestModalOpen(false)}>
                <X className="w-5 h-5 text-[#4A3728]" />
              </button>
            </div>

            <p className="text-xs text-[#7A6A5A]">
              If the piece was dispatched with certified bubble packaging or the patron’s evidence does not match your shipment, submit your notes for Hastkala Admin Mediation.
            </p>

            <div className="space-y-1.5 text-xs">
              <label className="font-semibold text-[#4A3728] block">
                Artisan atelier explanation
              </label>
              <textarea
                rows={4}
                value={artisanNote}
                onChange={(e) => setArtisanNote(e.target.value)}
                placeholder="Detail packaging method, photographic dispatch proof, or reasons for disagreement..."
                className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F] resize-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setContestModalOpen(false)}
                className="px-4 py-2 border border-[#E3D8C6] rounded-craft text-xs font-semibold text-[#4A3728] hover:bg-[#F6F0E6]"
              >
                Cancel
              </button>
              <button
                onClick={handleContestClaim}
                className="px-5 py-2 bg-red-600 text-white rounded-craft text-xs font-semibold hover:bg-red-700"
              >
                Submit for Mediation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
