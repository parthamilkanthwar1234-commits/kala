"use client";

import React, { useState } from "react";
import {
  RotateCcw,
  X,
  Upload,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ShieldAlert,
} from "lucide-react";
import { ReturnRequest, ReturnReason } from "@/lib/db/types";
import { formatPrice } from "@/lib/utils";

interface ReturnRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  orderNumber: string;
  orderItemId: string;
  productId: string;
  productTitle: string;
  productImage: string;
  storeId: string;
  storeName: string;
  totalPrice: number;
  sellerAmount: number;
  platformCommission: number;
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  onSubmitted?: (claim: ReturnRequest) => void;
}

export default function ReturnRequestModal({
  isOpen,
  onClose,
  orderId,
  orderNumber,
  orderItemId,
  productId,
  productTitle,
  productImage,
  storeId,
  storeName,
  totalPrice,
  sellerAmount,
  platformCommission,
  customerName,
  customerPhone = "+91 98765 43210",
  customerEmail = "patron@example.com",
  onSubmitted,
}: ReturnRequestModalProps) {
  const [reason, setReason] = useState<ReturnReason>("damaged_in_transit");
  const [requestedAction, setRequestedAction] = useState<"refund" | "replacement">("refund");
  const [detailedNote, setDetailedNote] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailedNote.trim() || detailedNote.trim().length < 15) {
      setError("Please describe the issue in at least 15 characters to assist the artisan.");
      return;
    }

    const newClaim: ReturnRequest = {
      id: "ret-" + Date.now(),
      orderId,
      orderNumber,
      orderItemId,
      productId,
      productTitle,
      productImage,
      storeId,
      storeName,
      customerName,
      customerPhone,
      customerEmail,
      reason,
      detailedNote: detailedNote.trim(),
      evidenceImages: evidenceUrl.trim()
        ? [evidenceUrl.trim()]
        : [
            "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
          ],
      status: "pending_artisan_review",
      requestedAction,
      refundAmount: totalPrice,
      sellerSplitReversal: sellerAmount,
      platformFeeReversal: platformCommission,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      const existing: ReturnRequest[] = JSON.parse(
        localStorage.getItem("hastkala_returns") || "[]"
      );
      existing.unshift(newClaim);
      localStorage.setItem("hastkala_returns", JSON.stringify(existing));
    } catch (err) {
      console.error(err);
    }

    setSubmitted(true);
    if (onSubmitted) onSubmitted(newClaim);

    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-craft-modal relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#7A6A5A] hover:text-[#4A3728] p-1 rounded-full"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-3">
            <div className="w-14 h-14 bg-[#7C8B6F]/20 text-[#7C8B6F] rounded-full flex items-center justify-center mx-auto border border-[#7C8B6F]/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl text-[#4A3728]">Return Claim Registered</h3>
            <p className="text-xs text-[#7A6A5A] max-w-sm mx-auto leading-relaxed">
              Your request has been forwarded to <strong>{storeName}</strong>. The artisan has 48 hours to
              review evidence and approve your {requestedAction}.
            </p>
          </div>
        ) : (
          <>
            <div className="border-b border-[#E3D8C6] pb-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#B9613F] uppercase tracking-wider">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Hastkala Patron Protection Guarantee</span>
              </div>
              <h2 className="font-serif text-2xl text-[#4A3728] mt-1">Request Return / Replacement</h2>
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-[#E3D8C6]/60">
                <img
                  src={productImage}
                  alt={productTitle}
                  className="w-12 h-12 rounded-craft-sm object-cover border border-[#E3D8C6] bg-[#ECE3D2]"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-sm font-semibold text-[#4A3728] truncate">
                    {productTitle}
                  </p>
                  <p className="text-[11px] text-[#7A6A5A]">
                    Order #{orderNumber} • Atelier: {storeName}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#4A3728]">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-craft text-xs text-red-700 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Reason */}
              <div className="space-y-1">
                <label className="font-semibold text-[#4A3728] block">Reason for Claim</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value as ReturnReason)}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                >
                  <option value="damaged_in_transit">Transit Damage (Broken/Cracked/Torn packaging)</option>
                  <option value="wrong_item">Received Wrong Handcrafted Item or Size</option>
                  <option value="not_as_described">Significantly Disparate from Gallery Description</option>
                  <option value="quality_issue">Handcraft Flaw or Structural Defect</option>
                  <option value="change_of_mind">Changed Mind (Within 7-day return policy)</option>
                </select>
              </div>

              {/* Action */}
              <div className="space-y-1.5">
                <label className="font-semibold text-[#4A3728] block">Preferred Resolution</label>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`p-3 rounded-craft border cursor-pointer flex flex-col justify-between ${
                      requestedAction === "refund"
                        ? "bg-[#B9613F]/10 border-[#B9613F] text-[#4A3728]"
                        : "bg-white border-[#E3D8C6] text-[#7A6A5A]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="requestedAction"
                        checked={requestedAction === "refund"}
                        onChange={() => setRequestedAction("refund")}
                        className="text-[#B9613F]"
                      />
                      <span className="font-semibold text-xs">Cashfree Refund</span>
                    </div>
                    <span className="text-[10px] mt-1 text-[#7A6A5A]">
                      100% full refund back to original payment method
                    </span>
                  </label>

                  <label
                    className={`p-3 rounded-craft border cursor-pointer flex flex-col justify-between ${
                      requestedAction === "replacement"
                        ? "bg-[#B9613F]/10 border-[#B9613F] text-[#4A3728]"
                        : "bg-white border-[#E3D8C6] text-[#7A6A5A]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="requestedAction"
                        checked={requestedAction === "replacement"}
                        onChange={() => setRequestedAction("replacement")}
                        className="text-[#B9613F]"
                      />
                      <span className="font-semibold text-xs">Artisan Replacement</span>
                    </div>
                    <span className="text-[10px] mt-1 text-[#7A6A5A]">
                      Freshly crafted replacement dispatched by atelier
                    </span>
                  </label>
                </div>
              </div>

              {/* Detailed Note */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="font-semibold text-[#4A3728] block">Detailed Explanation</label>
                  <span className="text-[10px] text-[#7A6A5A]">Min 15 chars</span>
                </div>
                <textarea
                  rows={3}
                  value={detailedNote}
                  onChange={(e) => setDetailedNote(e.target.value)}
                  placeholder="Explain exactly what was found upon opening the package (e.g. cracked ceramic glaze, torn silk border, missing component)..."
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F] resize-none"
                  required
                />
              </div>

              {/* Evidence URL / Mock upload */}
              <div className="space-y-1">
                <label className="font-semibold text-[#4A3728] block flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5 text-[#7C8B6F]" />
                    <span>Evidence Photo URL (Required for transit damage)</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEvidenceUrl(
                        "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80"
                      )
                    }
                    className="text-[10px] text-[#B9613F] hover:underline"
                  >
                    Use Sample Damage Photo
                  </button>
                </label>
                <input
                  type="url"
                  value={evidenceUrl}
                  onChange={(e) => setEvidenceUrl(e.target.value)}
                  placeholder="https://... (Photo of damaged package or defect)"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              {/* Split transparency alert */}
              <div className="p-3 bg-[#ECE3D2]/50 border border-[#E3D8C6] rounded-craft text-[11px] text-[#4A3728] space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-[#B9613F]">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Cashfree Split Reversal Ledger</span>
                </div>
                <p className="text-[#7A6A5A]">
                  Upon artisan approval, Cashfree reverses the ₹{sellerAmount} artisan payout allocation and ₹{platformCommission} platform fee, crediting {formatPrice(totalPrice)} to your source account.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E3D8C6]">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-[#E3D8C6] rounded-craft font-semibold text-[#4A3728] hover:bg-[#F6F0E6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] transition-colors"
                >
                  Submit Return Claim
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
