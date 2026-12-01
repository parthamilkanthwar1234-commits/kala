import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { MOCK_STORES } from "@/lib/db/mock-data";
import { SITE_NAME } from "@/config/site";
import { CraftImage } from "@/components/craft/CraftImage";

export default function ArtisansDirectoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Living Craft Lineages
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A3728]">
          Master Artisans &amp; Studios
        </h1>
        <p className="text-sm text-[#7A6A5A] max-w-2xl">
          Meet the independent workshops and regional collectives behind {SITE_NAME}, preserving
          generations of handloom, ceramic, mineral-dye, and bell-metal discipline.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {MOCK_STORES.map((store) => (
          <article
            key={store.id}
            className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft overflow-hidden flex flex-col justify-between hover:border-[#B9613F] transition-colors"
          >
            <div className="relative h-56 bg-[#ECE3D2]">
              <CraftImage
                src={store.bannerUrl}
                alt={store.storeName}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3.5 text-white">
                <CraftImage
                  src={store.logoUrl}
                  alt={store.storeName}
                  className="w-14 h-14 rounded-full border-2 border-[#FBF8F2] shrink-0"
                />
                <div>
                  <h2 className="font-serif text-2xl font-normal text-white leading-tight">
                    {store.storeName}
                  </h2>
                  <p className="text-xs text-[#E3D8C6] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E3D8C6]" />
                    <span>
                      {store.city}, {store.state}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-craft-sm bg-[#7C8B6F]/15 text-[#4A3728] font-medium border border-[#7C8B6F]/30">
                    {store.craftTradition}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-craft-sm bg-[#ECE3D2] text-[#4A3728] font-medium">
                    {store.yearsActive} Years Active
                  </span>
                  <span className="px-2.5 py-0.5 rounded-craft-sm bg-[#F6F0E6] border border-[#E3D8C6] text-[#B9613F] font-semibold">
                    ★ {store.rating} ({store.totalReviews})
                  </span>
                </div>

                <p className="text-sm text-[#7A6A5A] leading-relaxed">{store.brandStory}</p>
              </div>

              <div className="pt-4 border-t border-[#E3D8C6] flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-[11px] text-[#7C8B6F] font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Direct 90% Easy Split Atelier</span>
                </div>
                <Link
                  href={`/artisan/${store.slug}`}
                  className="px-4 py-2 bg-[#B9613F] text-white rounded-craft text-xs font-medium hover:bg-[#A35334] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Visit Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
