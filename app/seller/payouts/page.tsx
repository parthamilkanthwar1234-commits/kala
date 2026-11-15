"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Wallet,
  ArrowUpRight,
  ShieldCheck,
  Building,
  CheckCircle2,
  Clock,
  Download,
  AlertCircle,
  HelpCircle,
  FileSpreadsheet,
} from "lucide-react";
import SellerNav from "@/components/seller/SellerNav";
import { MOCK_PAYOUT_SETTLEMENTS } from "@/lib/db/mock-data";
import { PayoutSettlement } from "@/lib/db/types";
import { formatPrice, formatDate } from "@/lib/utils";

export default function SellerPayoutsPage() {
  const [settlements, setSettlements] = useState<PayoutSettlement[]>(MOCK_PAYOUT_SETTLEMENTS);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Financial aggregates
  const totalGross = settlements.reduce((sum, s) => sum + s.grossAmount, 0);
  const totalCommission = settlements.reduce((sum, s) => sum + s.platformCommission, 0);
  const totalTcs = settlements.reduce((sum, s) => sum + s.tcsDeduction, 0);
  const totalNetSettled = settlements
    .filter((s) => s.status === "settled")
    .reduce((sum, s) => sum + s.netSettledAmount, 0);
  const inEscrow = settlements
    .filter((s) => s.status === "in_escrow" || s.status === "processing")
    .reduce((sum, s) => sum + s.netSettledAmount, 0);

  const filteredSettlements = settlements.filter((s) => {
    if (filterStatus === "settled") return s.status === "settled";
    if (filterStatus === "in_escrow") return s.status === "in_escrow";
    return true;
  });

  const handleExportStatement = () => {
    setToastMessage("GST-compliant settlement ledger CSV generated & downloaded.");
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <SellerNav />

      {/* Toast */}
      {toastMessage && (
        <div className="p-4 bg-[#7C8B6F]/20 border border-[#7C8B6F] text-[#4A3728] rounded-craft text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-[#7C8B6F] shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3D8C6] pb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7C8B6F]">
            Direct Vendor Treasury
          </span>
          <h1 className="font-serif text-3xl font-semibold text-[#4A3728]">
            Cashfree Easy Split Payouts
          </h1>
          <p className="text-xs text-[#7A6A5A] mt-1">
            Automated T+1 settlements directly into your verified atelier bank account with transparent 90% splits.
          </p>
        </div>

        <button
          onClick={handleExportStatement}
          className="px-4 py-2 bg-white border border-[#E3D8C6] text-xs font-semibold text-[#4A3728] hover:bg-[#F6F0E6] rounded-craft flex items-center gap-2 self-start sm:self-auto transition-colors"
        >
          <FileSpreadsheet className="w-4 h-4 text-[#7C8B6F]" />
          <span>Export Tax Statement</span>
        </button>
      </div>

      {/* Cashfree Vendor Status Banner */}
      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-craft">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#7C8B6F]/20 border border-[#7C8B6F]/30 flex items-center justify-center text-[#7C8B6F] shrink-0">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
                HDFC Bank Atelier Account
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#7C8B6F]/20 text-[#627056] border border-[#7C8B6F]/30">
                Verified by Cashfree
              </span>
            </div>
            <p className="text-xs text-[#7A6A5A]">
              Account: •••• 4921 • IFSC: HDFC0001249 • Cashfree Vendor ID:{" "}
              <strong className="font-mono text-[#4A3728]">CF_VEN_HASTKALA_01</strong>
            </p>
          </div>
        </div>

        <div className="text-left md:text-right border-t md:border-t-0 border-[#E3D8C6] pt-3 md:pt-0">
          <span className="text-[10px] uppercase font-semibold text-[#7A6A5A]">
            Settlement Frequency
          </span>
          <p className="font-serif text-base font-semibold text-[#4A3728]">Daily T+1 Automated</p>
          <p className="text-[11px] text-[#7C8B6F]">Next clearance: Tomorrow, 11:00 AM IST</p>
        </div>
      </div>

      {/* 4 Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-2 shadow-craft">
          <span className="text-xs font-semibold text-[#7A6A5A]">Total Handcraft Sales</span>
          <p className="font-serif text-2xl font-bold text-[#4A3728]">{formatPrice(totalGross)}</p>
          <p className="text-[11px] text-[#7C8B6F]">Gross patron orders</p>
        </div>

        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-2 shadow-craft">
          <span className="text-xs font-semibold text-[#7A6A5A]">Net Disbursed to Bank</span>
          <p className="font-serif text-2xl font-bold text-[#7C8B6F]">
            {formatPrice(totalNetSettled)}
          </p>
          <p className="text-[11px] text-[#7A6A5A]">Direct NEFT/UPI deposits</p>
        </div>

        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-2 shadow-craft">
          <span className="text-xs font-semibold text-[#7A6A5A]">In Escrow / Clearance</span>
          <p className="font-serif text-2xl font-bold text-[#B9613F]">{formatPrice(inEscrow)}</p>
          <p className="text-[11px] text-[#7A6A5A]">Clears post delivery confirmation</p>
        </div>

        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-2 shadow-craft">
          <span className="text-xs font-semibold text-[#7A6A5A]">Platform Fees & TCS</span>
          <p className="font-serif text-2xl font-bold text-[#4A3728]">
            {formatPrice(totalCommission + totalTcs)}
          </p>
          <p className="text-[11px] text-[#7A6A5A]">10% platform + 1% GST TCS</p>
        </div>
      </div>

      {/* Settlement Ledger Table */}
      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft overflow-hidden shadow-craft space-y-4 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E3D8C6] pb-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#4A3728]">
              Automated Settlement Ledger
            </h2>
            <p className="text-xs text-[#7A6A5A]">
              Itemised breakdowns matching Cashfree Payments Easy Split transaction IDs.
            </p>
          </div>

          <div className="flex gap-2 text-xs">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-3 py-1.5 rounded-craft font-semibold ${
                filterStatus === "all"
                  ? "bg-[#B9613F] text-white"
                  : "bg-white border border-[#E3D8C6] text-[#7A6A5A]"
              }`}
            >
              All Settlements
            </button>
            <button
              onClick={() => setFilterStatus("settled")}
              className={`px-3 py-1.5 rounded-craft font-semibold ${
                filterStatus === "settled"
                  ? "bg-[#B9613F] text-white"
                  : "bg-white border border-[#E3D8C6] text-[#7A6A5A]"
              }`}
            >
              Settled
            </button>
            <button
              onClick={() => setFilterStatus("in_escrow")}
              className={`px-3 py-1.5 rounded-craft font-semibold ${
                filterStatus === "in_escrow"
                  ? "bg-[#B9613F] text-white"
                  : "bg-white border border-[#E3D8C6] text-[#7A6A5A]"
              }`}
            >
              In Escrow
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E3D8C6] text-[#7A6A5A] uppercase text-[10px] tracking-wider">
                <th className="pb-3 font-semibold">Settlement ID</th>
                <th className="pb-3 font-semibold">Order</th>
                <th className="pb-3 font-semibold">Gross Volume</th>
                <th className="pb-3 font-semibold">10% Platform</th>
                <th className="pb-3 font-semibold">1% GST TCS</th>
                <th className="pb-3 font-semibold">Net Payout</th>
                <th className="pb-3 font-semibold">Cashfree Ref</th>
                <th className="pb-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3D8C6]">
              {filteredSettlements.map((s) => (
                <tr key={s.id} className="hover:bg-[#ECE3D2]/40 transition-colors">
                  <td className="py-3.5 font-mono font-semibold text-[#4A3728]">
                    {s.settlementNumber}
                  </td>
                  <td className="py-3.5 text-[#4A3728]">
                    <span className="font-semibold">{s.orderNumber}</span>
                  </td>
                  <td className="py-3.5 font-semibold text-[#4A3728]">
                    {formatPrice(s.grossAmount)}
                  </td>
                  <td className="py-3.5 text-[#7A6A5A]">
                    -{formatPrice(s.platformCommission)}
                  </td>
                  <td className="py-3.5 text-[#7A6A5A]">
                    -{formatPrice(s.tcsDeduction)}
                  </td>
                  <td className="py-3.5 font-bold text-[#7C8B6F]">
                    {formatPrice(s.netSettledAmount)}
                  </td>
                  <td className="py-3.5 font-mono text-[11px] text-[#7A6A5A]">
                    {s.cashfreeTransferId}
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                        s.status === "settled"
                          ? "bg-[#7C8B6F]/20 text-[#627056] border border-[#7C8B6F]/30"
                          : s.status === "in_escrow"
                          ? "bg-amber-100 text-amber-900 border border-amber-300"
                          : "bg-blue-100 text-blue-900 border border-blue-200"
                      }`}
                    >
                      {s.status.replace(/_/g, " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tax & Intermediary Compliance Disclaimer */}
      <div className="p-4 bg-[#ECE3D2]/50 border border-[#E3D8C6] rounded-craft text-xs text-[#7A6A5A] space-y-2">
        <div className="flex items-center gap-2 font-semibold text-[#4A3728]">
          <ShieldCheck className="w-4 h-4 text-[#7C8B6F]" />
          <span>Statutory Compliance & Banking Escrow Notice</span>
        </div>
        <p className="leading-relaxed">
          {/* Note: Marketplace intermediary legal & tax review recommended */}
          Vendor payouts are managed in strict adherence to RBI Marketplace Escrow guidelines. Hastkala acts as an Electronic Commerce Operator (ECO) under Section 9(5) and Section 52 of the Central Goods and Services Tax Act, 2017. Tax Collection at Source (TCS) of 1% is withheld and remitted to the Government of India. All net funds are disbursed directly by Cashfree Payments India Pvt. Ltd. into the seller’s verified IFSC account.
        </p>
      </div>
    </div>
  );
}
