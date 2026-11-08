import React from "react";
import Link from "next/link";
import {
  Store,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  Banknote,
  CheckCircle2,
} from "lucide-react";
import { SITE_NAME } from "@/config/site";

export default function SellLandingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Empowering Indian Craftspeople
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#4A3728] leading-tight">
          Sell Directly to Patrons Worldwide with 90% Payouts
        </h1>
        <p className="text-sm sm:text-base text-[#7A6A5A] leading-relaxed">
          Join {SITE_NAME}&apos;s verified artisan guild. Build your dedicated digital atelier, set your
          own pricing, and receive automated payments directly via Cashfree Easy Split.
        </p>
        <div className="pt-2">
          <Link
            href="/seller/onboard"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#B9613F] text-white rounded-craft text-sm font-semibold hover:bg-[#A35334] transition-colors shadow-craft"
          >
            <Store className="w-4 h-4" />
            <span>Start Artisan Onboarding Wizard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 3 Value Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#B9613F]/10 text-[#B9613F] flex items-center justify-center">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#4A3728]">
            Industry Lowest 10% Platform Fee
          </h3>
          <p className="text-xs text-[#7A6A5A] leading-relaxed">
            Commercial marketplaces deduct 30% to 50% from rural craftspeople. On {SITE_NAME}, you retain
            90% of every sale, every single time.
          </p>
        </div>

        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#7C8B6F]/15 text-[#7C8B6F] flex items-center justify-center">
            <Banknote className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#4A3728]">
            Cashfree Easy Split Automation
          </h3>
          <p className="text-xs text-[#7A6A5A] leading-relaxed">
            No waiting months for marketplace payouts. Customer payments split automatically into your
            verified vendor account upon dispatch.
          </p>
        </div>

        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#B9613F]/10 text-[#B9613F] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#4A3728]">
            Authentic GI Verification
          </h3>
          <p className="text-xs text-[#7A6A5A] leading-relaxed">
            Zero powerlooms or mass-factory replicas permitted. Your genuine handloom and handmade
            creations are showcased with dignity.
          </p>
        </div>
      </div>
    </div>
  );
}
