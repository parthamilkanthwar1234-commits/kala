import React from "react";
import Link from "next/link";
import { SITE_NAME } from "@/config/site";
import { ShieldCheck, RotateCcw } from "lucide-react";

export default function ReturnsPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Fair Craft Exchange
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Returns & Replacement Policy
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Effective from November 2026 • 7-day handcrafted return window
        </p>
      </div>

      <div className="prose prose-stone text-xs text-[#7A6A5A] leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            1. 7-Day Handcrafted Return Window
          </h2>
          <p>
            If your piece arrives physically damaged during transit, defective, wrong in specifications,
            or noticeably disparate from description, you may raise a return or replacement request
            within 7 days of verified doorstep delivery directly from &quot;My Orders&quot;.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            2. Organic Variation Disclosure
          </h2>
          <p>
            Authentic handmade craft embodies natural variation. Subtle asymmetries in block print
            alignment, natural indigo bleeding, terracotta kiln smoke undertones, or Dhokra beeswax
            surface grains are not considered manufacturing defects. They are hallmarks of human
            craftsmanship.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            3. Photographic Evidence & Dispute Review
          </h2>
          <p>
            When raising a return request for damaged pottery or misprinted textiles, patrons are
            prompted to attach 2-3 clear photographs showing the transit packaging and damage. Our
            central trust team mediates between the patron and the master artisan to authorize an
            immediate replacement or refund.
          </p>
        </section>
      </div>
    </div>
  );
}
