import React from "react";
import Link from "next/link";
import { SITE_NAME } from "@/config/site";
import { ShieldCheck, Banknote } from "lucide-react";

export default function RefundsPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Cashfree Easy Split Mechanics
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Refund & Settlement Reversal Policy
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Automated multi-seller split reversal and banking credit timelines
        </p>
      </div>

      <div className="prose prose-stone text-xs text-[#7A6A5A] leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            1. Cashfree Automated Reversals
          </h2>
          <p>
            When an order or item return is approved, refunds are credited back to the original payment
            instrument (UPI, Net Banking, or Credit/Debit Card) via Cashfree Payments within 5–7
            banking business days.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            2. Split & Platform Fee Reversal
          </h2>
          <p>
            For online marketplace orders, a refund reverses both the 90% artisan payout allocation and
            the 10% platform commission proportionally. If a vendor settlement has already been disbursed
            prior to the dispute, an automated recovery entry is scheduled against the artisan&apos;s
            subsequent Cashfree payout cycle.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            3. Cash on Delivery (COD) Refunds
          </h2>
          <p>
            For orders delivered via Cash on Delivery, refunds are remitted to the patron&apos;s verified
            UPI ID or bank account (IFSC) through Cashfree Payouts upon successful return inspection.
          </p>
        </section>
      </div>
    </div>
  );
}
