"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  User,
  Send,
} from "lucide-react";
import { SellerNav } from "@/components/seller/SellerNav";
import { formatPrice, formatDate } from "@/lib/utils";

export default function SellerCustomisationsPage() {
  const [requests, setRequests] = useState([
    {
      id: "cust_001",
      patronName: "Dr. Meenakshi Sundaram",
      patronEmail: "meenakshi@hospital.org",
      productTitle: "Handloom Modal Silk Ajrakh Saree",
      dateRequested: "2026-11-04T10:30:00Z",
      status: "pending", // 'pending' | 'quoted' | 'accepted' | 'declined'
      details:
        "Would love this saree lengthened to 7 meters with a blouse piece in contrast wild madder red rather than indigo. Intended for daughter's wedding in December.",
      sellerQuote: null as number | null,
      leadDays: null as number | null,
    },
    {
      id: "cust_002",
      patronName: "Kabir Mathur",
      patronEmail: "kabir.m@designstudio.in",
      productTitle: "Wild Turmeric Kutch Kurta Fabric",
      dateRequested: "2026-10-28T14:15:00Z",
      status: "quoted",
      details: "Need 12 uncut meters for bespoke groom party kurtas in traditional star block pattern.",
      sellerQuote: 7800,
      leadDays: 8,
    },
  ]);

  const [activeQuotingId, setActiveQuotingId] = useState<string | null>(null);
  const [quoteAmount, setQuoteAmount] = useState<number>(5400);
  const [leadDaysInput, setLeadDaysInput] = useState<number>(6);

  const handleSendQuote = (id: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: "quoted", sellerQuote: quoteAmount, leadDays: leadDaysInput }
          : r
      )
    );
    setActiveQuotingId(null);
  };

  const handleDecline = (id: string) => {
    if (confirm("Decline this bespoke customisation enquiry?")) {
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: "declined" } : r))
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="border-b border-[#E3D8C6] pb-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            Bespoke Commissions
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Patron Customisation Requests
          </h1>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <SellerNav />

        <div className="flex-1 space-y-6 w-full">
          <div className="p-4 rounded-craft bg-[#ECE3D2]/50 border border-[#E3D8C6] text-xs text-[#4A3728] space-y-1">
            <p className="font-semibold text-[#B9613F]">Custom Commissions Policy:</p>
            <p className="text-[#7A6A5A]">
              Review patron specifications, estimate your natural dye preparation time and fabric
              yardage, and transmit a transparent quotation. Once accepted by the patron, 90% is
              escrowed into your Cashfree vendor balance.
            </p>
          </div>

          <div className="space-y-4">
            {requests.map((req) => (
              <div
                key={req.id}
                className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3D8C6] pb-3 text-xs">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#4A3728]">
                      {req.productTitle}
                    </h3>
                    <p className="text-[11px] text-[#7A6A5A]">
                      Enquiry from: <strong className="text-[#4A3728]">{req.patronName}</strong> ({req.patronEmail}) • {formatDate(req.dateRequested)}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full uppercase font-bold text-[10px] ${
                      req.status === "quoted"
                        ? "bg-blue-100 text-blue-800"
                        : req.status === "declined"
                        ? "bg-red-100 text-red-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {req.status}
                  </span>
                </div>

                <div className="p-4 bg-white rounded-craft border border-[#E3D8C6] text-xs space-y-2">
                  <p className="font-semibold text-[#4A3728]">Patron Custom Request:</p>
                  <p className="text-[#7A6A5A] leading-relaxed italic">&quot;{req.details}&quot;</p>
                </div>

                {req.status === "quoted" && (
                  <div className="p-3 bg-[#7C8B6F]/10 border border-[#7C8B6F]/25 rounded-craft text-xs flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-[#7A6A5A] block">Transmitted Quote to Patron:</span>
                      <strong className="text-sm text-[#4A3728]">{formatPrice(req.sellerQuote || 0)}</strong>
                      <span className="text-[11px] text-[#7A6A5A]"> ({req.leadDays} days craft lead time)</span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#7C8B6F]">Awaiting Patron Confirmation</span>
                  </div>
                )}

                {/* Quoting Form */}
                {activeQuotingId === req.id && (
                  <div className="p-4 bg-white border border-[#B9613F] rounded-craft space-y-3 text-xs">
                    <p className="font-semibold text-[#4A3728]">Prepare Quote for {req.patronName}:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-semibold block mb-1 text-[#4A3728]">Total Price Quote (₹)</label>
                        <input
                          type="number"
                          value={quoteAmount}
                          onChange={(e) => setQuoteAmount(Number(e.target.value))}
                          className="w-full p-2 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                        />
                        <span className="text-[10px] text-[#7C8B6F] mt-1 block">
                          Your 90% payout: {formatPrice(quoteAmount * 0.9)}
                        </span>
                      </div>
                      <div>
                        <label className="font-semibold block mb-1 text-[#4A3728]">Estimated Craft Lead Days</label>
                        <input
                          type="number"
                          value={leadDaysInput}
                          onChange={(e) => setLeadDaysInput(Number(e.target.value))}
                          className="w-full p-2 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => setActiveQuotingId(null)}
                        className="px-3 py-1.5 border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleSendQuote(req.id)}
                        className="px-4 py-1.5 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Quote to Patron</span>
                      </button>
                    </div>
                  </div>
                )}

                {req.status === "pending" && activeQuotingId !== req.id && (
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={() => handleDecline(req.id)}
                      className="px-3.5 py-1.5 border border-[#E3D8C6] text-xs font-semibold text-red-700 hover:bg-red-50 rounded-craft"
                    >
                      Decline Request
                    </button>
                    <button
                      onClick={() => setActiveQuotingId(req.id)}
                      className="px-4 py-1.5 bg-[#B9613F] text-white text-xs font-semibold hover:bg-[#A35334] rounded-craft"
                    >
                      Propose Quote & Timeline
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
