import React from "react";
import { SITE_NAME } from "@/config/site";

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Effective from November 2026 • Digital Personal Data Protection (DPDP) Act compliance
        </p>
      </div>

      <div className="prose prose-stone text-xs text-[#7A6A5A] leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            1. Information We Collect
          </h2>
          <p>
            We collect patron name, contact number, delivery address, and order transaction details for
            the sole purpose of fulfilling your handcrafted orders, enabling delivery tracking, and
            processing payment settlements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            2. Payment Security & Zero Bank Credential Storage
          </h2>
          <p>
            {SITE_NAME} never collects or stores credit card numbers, CVVs, net banking passwords, or
            artisan bank account credentials on our servers. All sensitive financial transactions and
            vendor KYC records are secured by Cashfree Payments under strict PCI-DSS Level 1 compliance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            3. Communications & OTP
          </h2>
          <p>
            Phone numbers are verified via transactional OTPs powered by secure telecommunication
            gateways (MSG91). We do not sell or rent customer data to third-party advertisers.
          </p>
        </section>
      </div>
    </div>
  );
}
