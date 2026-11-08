import React from "react";
import Link from "next/link";
import { MapPin, Award, ArrowRight, ShieldCheck } from "lucide-react";
import { MOCK_STORES } from "@/lib/db/mock-data";
import { SITE_NAME } from "@/config/site";

export default function ArtisansDirectoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          The Custodians of Heritage
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A3728]">
          Master Artisans & Collectives
        </h1>
        <p className="text-sm text-[#7A6A5A] max-w-2xl">
          Meet the verified craftspeople behind {SITE_NAME}. Each collective preserves ancestral
          techniques spanning decades of unbroken family tradition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {MOCK_STORES.map((store) => (
          <div
            key={store.id}
            className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft overflow-hidden flex flex-col justify-between shadow-craft hover:border-[#B9613F] transition-all"
          >
            <div className="relative h-48 bg-[#ECE3D2]">
              <img
                src={store.bannerUrl}
                alt={store.storeName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
                <img
                  src={store.logoUrl}
                  alt={store.storeName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                />
                <div>
                  <h2 className="font-serif text-xl font-bold text-white leading-tight">
                    {store.storeName}
                  </h2>
                  <p className="text-xs text-[#E3D8C6] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#B9613F]" />
                    {store.city}, {store.state}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#7C8B6F]/15 text-[#4A3728] font-semibold border border-[#7C8B6F]/30">
                    {store.craftTradition}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ECE3D2] text-[#4A3728] font-medium">
                    {store.yearsActive} Years Active
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#B9613F]/10 text-[#B9613F] font-semibold">
                    ★ {store.rating} ({store.totalReviews} reviews)
                  </span>
                </div>

                <p className="text-xs text-[#7A6A5A] leading-relaxed">
                  {store.brandStory}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E3D8C6] flex items-center justify-between">
                <div className="flex items-center gap-1 text-[11px] text-[#7C8B6F] font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified Cashfree Easy Split Atelier</span>
                </div>
                <Link
                  href={`/artisan/${store.slug}`}
                  className="px-4 py-2 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] transition-colors flex items-center gap-1.5"
                >
                  <span>Visit Storefront</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
