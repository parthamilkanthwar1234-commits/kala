import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Award,
  Sparkles,
  ShieldCheck,
  Instagram,
  Heart,
  ChevronRight,
  Store as StoreIcon,
} from "lucide-react";
import { getStoreBySlug, getProductsByStore, MOCK_REVIEWS } from "@/lib/db/mock-data";
import { ProductCard } from "@/components/craft/ProductCard";
import { CraftImage } from "@/components/craft/CraftImage";

interface ArtisanPageProps {
  params: {
    storeSlug: string;
  };
}

export default function ArtisanStorefrontPage({ params }: ArtisanPageProps) {
  const store = getStoreBySlug(params.storeSlug);
  if (!store) {
    notFound();
  }

  const products = getProductsByStore(store.id);

  return (
    <div className="space-y-12 pb-16">
      {/* Banner & Atelier Hero */}
      <div className="relative bg-[#ECE3D2] border-b border-[#E3D8C6]">
        <div className="h-64 sm:h-80 w-full overflow-hidden relative">
          <CraftImage
            src={store.bannerUrl}
            alt={store.storeName}
            fallbackText={store.storeName}
            fallbackCraft={store.craftTradition}
            className="w-full h-full"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-16 sm:-mt-20 pb-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <img
                src={store.logoUrl}
                alt={store.storeName}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-[#FBF8F2] shadow-craft bg-[#FBF8F2]"
              />
              <div className="space-y-1 text-white sm:text-[#4A3728]">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#7C8B6F] text-white text-[11px] font-semibold mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Master Guild</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-white sm:text-[#4A3728]">
                  {store.storeName}
                </h1>
                <p className="text-xs text-[#E3D8C6] sm:text-[#7A6A5A] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B9613F]" />
                  <span>
                    {store.city}, {store.state} • {store.craftTradition}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <div className="p-3 bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] shadow-sm text-center">
                <span className="font-serif text-lg font-bold text-[#4A3728] block">
                  ★ {store.rating}
                </span>
                <span className="text-[10px] text-[#7A6A5A]">
                  {store.totalReviews} Collector Reviews
                </span>
              </div>
              <div className="p-3 bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] shadow-sm text-center">
                <span className="font-serif text-lg font-bold text-[#4A3728] block">
                  {store.yearsActive} Yrs
                </span>
                <span className="text-[10px] text-[#7A6A5A]">Generational Craft</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heritage Story Narrative */}
        <section className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 sm:p-10 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            The Master Maker Story
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#4A3728]">
            {store.tagline}
          </h2>
          <p className="text-sm text-[#7A6A5A] leading-relaxed max-w-4xl">
            {store.brandStory}
          </p>
          <div className="pt-2 flex items-center gap-4 text-xs text-[#7A6A5A]">
            <span>{store.instagramHandle}</span>
            <span>•</span>
            <span>Direct Cashfree Easy Split Settlement: 90% direct payout</span>
          </div>
        </section>

        {/* Handcrafted Catalog from this Store */}
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-[#E3D8C6] pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#7C8B6F]">
                Handcrafted at this Atelier
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#4A3728] mt-1">
                Creations by {store.storeName} ({products.length})
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
