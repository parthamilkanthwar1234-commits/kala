import React from "react";
import Link from "next/link";
import { SITE_NAME } from "@/config/site";
import { AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react";

export default function CancellationPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Patron & Artisan Protection
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Cancellation Policy
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Effective from November 2026 • Governing all multi-seller purchases on {SITE_NAME}
        </p>
      </div>

      <div className="prose prose-stone text-xs text-[#7A6A5A] leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            1. Overview & Craft Ethos
          </h2>
          <p>
            Because each product on {SITE_NAME} is painstakingly handcrafted by rural artisans and
            independent collectives, cancellation rules balance patron flexibility with artisan
            livelihood protection. Once natural dyes are mixed or custom looms are set, cancellations
            incur irreversible material expenditure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            2. Cancellation Rules by Order Lifecycle Status
          </h2>
          <div className="space-y-2">
            <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-1">
              <strong className="text-[#4A3728]">Pending / Confirmed:</strong>
              <p>
                Instant cancellation is permitted via your &quot;My Orders&quot; dashboard with 100% full
                refund. Cashfree Easy Split allocations are cancelled instantly without penalty.
              </p>
            </div>

            <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-1">
              <strong className="text-[#4A3728]">Handcrafting / Processing:</strong>
              <p>
                If the piece is actively on the loom, wheel, or furnace, cancellation requires
                confirmation from the master artisan. If materials have not been cut or personalized,
                cancellation will be approved.
              </p>
            </div>

            <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-1">
              <strong className="text-[#4A3728]">Dispatched / Shipped:</strong>
              <p>
                Orders already in transit cannot be cancelled mid-route. Patrons can refuse physical
                delivery at the doorstep or initiate a return request upon arrival per our Return Policy.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
            3. Seller-Initiated Cancellations
          </h2>
          <p>
            In rare events where weather (e.g. monsoon drying delays for Ajrakh textiles or kiln firing
            imperfections in Blue Pottery) prevents fulfilling a piece to heirloom standards, the master
            artisan may cancel the order. In such events, patrons receive an immediate 100% refund plus a
            priority craft credit.
          </p>
        </section>
      </div>
    </div>
  );
}
