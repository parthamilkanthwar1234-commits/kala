import React from "react";
import { SITE_NAME } from "@/config/site";

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Terms of Service
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Effective from November 2026 • Governing use of {SITE_NAME}
        </p>
      </div>

      <div className="prose prose-stone text-xs text-[#7A6A5A] leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            1. Marketplace Nature
          </h2>
          <p>
            {SITE_NAME} operates as an intermediary marketplace platform under Section 79 of the
            Information Technology Act, 2000. We connect verified independent artisans, heritage guilds,
            and small handicraft businesses directly with patrons.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            2. Authentic Handcrafted Warranty
          </h2>
          <p>
            Sellers listed on {SITE_NAME} warrant that items sold under GI or handcrafted tags are
            produced through manual artisan techniques without factory industrial replication.
            Counterfeit, synthetic, or powerloom misrepresentations result in permanent vendor de-listing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            3. Payments & Easy Split
          </h2>
          <p>
            Payments are processed via RBI-licensed payment aggregator Cashfree Payments India Private
            Limited. Funds are split per vendor allocations and settled in adherence to Section 52 of
            the CGST Act (TCS).
          </p>
        </section>
      </div>
    </div>
  );
}
