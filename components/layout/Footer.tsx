"use client";

import React from "react";
import Link from "next/link";
import { SITE_NAME, SITE_CONFIG } from "@/config/site";
import { ShieldCheck, Sparkles, Truck, HeartHandshake, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#4A3728] text-[#F6F0E6] border-t border-[#35261B] mt-24">
      {/* Ethos Trust Band */}
      <div className="border-b border-[#5E4633] bg-[#3E2D20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-craft bg-[#5E4633] text-[#B9613F] shrink-0">
                <HeartHandshake className="w-5 h-5 text-[#E3D8C6]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#FBF8F2]">Direct Artisan Payout</h4>
                <p className="text-xs text-[#E3D8C6]/80 mt-1">
                  90% of purchase proceeds flow straight to master craftspeople with zero middlemen.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-craft bg-[#5E4633] text-[#B9613F] shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#E3D8C6]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#FBF8F2]">GI & Authentic Certified</h4>
                <p className="text-xs text-[#E3D8C6]/80 mt-1">
                  Every piece comes with a maker provenance seal and geographical craft certification.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-craft bg-[#5E4633] text-[#B9613F] shrink-0">
                <Truck className="w-5 h-5 text-[#E3D8C6]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#FBF8F2]">Insured Pan-India Delivery</h4>
                <p className="text-xs text-[#E3D8C6]/80 mt-1">
                  Reinforced eco-friendly packaging designed to protect fragile ceramics & textiles.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-craft bg-[#5E4633] text-[#B9613F] shrink-0">
                <Sparkles className="w-5 h-5 text-[#E3D8C6]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#FBF8F2]">Cashfree Easy Split</h4>
                <p className="text-xs text-[#E3D8C6]/80 mt-1">
                  Instant escrow payment split & automated vendor settlements powered by Cashfree.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-serif text-3xl font-normal text-[#FBF8F2] tracking-tight block">
              {SITE_NAME}
            </span>
            <p className="text-xs text-[#E3D8C6]/80 leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="pt-2">
              <p className="text-xs font-semibold text-[#FBF8F2] uppercase tracking-wider mb-2">
                Craft Guild Newsletter
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-[#35261B] border border-[#5E4633] rounded-craft px-3 py-2 text-xs text-[#FBF8F2] placeholder-[#E3D8C6]/50 focus:outline-none focus:border-[#B9613F] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#B9613F] text-white px-4 py-2 rounded-craft text-xs font-medium hover:bg-[#A35334] transition-colors"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Regional Crafts */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E3D8C6] mb-4">
              Craft Traditions
            </h4>
            <ul className="space-y-2 text-xs text-[#E3D8C6]/80">
              <li>
                <Link href="/shop?craft=ajrakh" className="hover:text-[#FBF8F2] transition-colors">
                  Kutch Ajrakh Block Prints
                </Link>
              </li>
              <li>
                <Link href="/shop?craft=madhubani" className="hover:text-[#FBF8F2] transition-colors">
                  Mithila Madhubani Paintings
                </Link>
              </li>
              <li>
                <Link href="/shop?craft=dhokra" className="hover:text-[#FBF8F2] transition-colors">
                  Bastar Dhokra Bell Metal
                </Link>
              </li>
              <li>
                <Link href="/shop?craft=pottery" className="hover:text-[#FBF8F2] transition-colors">
                  Jaipur Quartz Blue Pottery
                </Link>
              </li>
              <li>
                <Link href="/shop?craft=chanderi" className="hover:text-[#FBF8F2] transition-colors">
                  Chanderi Handloom Weaves
                </Link>
              </li>
              <li>
                <Link href="/shop?craft=wood" className="hover:text-[#FBF8F2] transition-colors">
                  Saharanpur Teak Carvings
                </Link>
              </li>
            </ul>
          </div>

          {/* Artisan & Selling */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E3D8C6] mb-4">
              For Artisans
            </h4>
            <ul className="space-y-2 text-xs text-[#E3D8C6]/80">
              <li>
                <Link
                  href="/seller/onboard"
                  className="hover:text-[#FBF8F2] transition-colors flex items-center gap-1"
                >
                  <span>Sell on {SITE_NAME}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#B9613F]" />
                </Link>
              </li>
              <li>
                <Link href="/seller/onboard" className="hover:text-[#FBF8F2] transition-colors">
                  Artisan Onboarding Guide
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-[#FBF8F2] transition-colors">
                  Fair Commission Policy (10%)
                </Link>
              </li>
              <li>
                <Link href="/seller/onboard" className="hover:text-[#FBF8F2] transition-colors">
                  Cashfree Easy Split Payouts
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#E3D8C6] mb-4">
              Patron Care & Policies
            </h4>
            <ul className="space-y-2 text-xs text-[#E3D8C6]/80">
              <li>
                <Link href="/orders" className="hover:text-[#FBF8F2] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/policies/cancellation" className="hover:text-[#FBF8F2] transition-colors">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-[#FBF8F2] transition-colors">
                  Returns & Exchange Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/refunds" className="hover:text-[#FBF8F2] transition-colors">
                  Refund & Split Reversal
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#FBF8F2] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#FBF8F2] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#5E4633] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E3D8C6]/70 gap-4">
          <p>© {new Date().getFullYear()} {SITE_NAME} Technologies Private Limited. Crafted with reverence in India.</p>
          <div className="flex items-center space-x-4">
            <span>Powered by Cashfree Easy Split</span>
            <span>•</span>
            <span>Pan-India Handcrafted GI Registry</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
