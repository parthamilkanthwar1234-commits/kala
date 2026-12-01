"use client";

import React, { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Award,
  Sparkles,
  ShieldCheck,
  Heart,
  ChevronRight,
  Store as StoreIcon,
  Search,
  Star,
  MessageSquare,
  Share2,
  Calendar,
  Layers,
  ArrowRight,
  Check,
} from "lucide-react";
import { getStoreBySlug, getProductsByStore, MOCK_REVIEWS } from "@/lib/db/mock-data";
import { ProductCard } from "@/components/craft/ProductCard";
import { CraftImage } from "@/components/craft/CraftImage";
import { formatPrice } from "@/lib/utils";

interface ArtisanPageProps {
  params: {
    storeSlug: string;
  };
}

export default function ArtisanStorefrontPage({ params }: ArtisanPageProps) {
  const clientParams = useParams();
  const storeSlug = params?.storeSlug || (clientParams?.storeSlug as string);
  const store = getStoreBySlug(storeSlug);

  if (!store) {
    notFound();
  }

  const allStoreProducts = getProductsByStore(store.id);

  // States
  const [activeTab, setActiveTab] = useState<"catalog" | "heritage" | "techniques" | "reviews">("catalog");
  const [inStoreQuery, setInStoreQuery] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(342);
  const [customiseOpen, setCustomiseOpen] = useState(false);
  const [customiseDetails, setCustomiseDetails] = useState("");
  const [customiseSent, setCustomiseSent] = useState(false);

  // In-store filtered products
  const filteredProducts = allStoreProducts.filter((p) =>
    inStoreQuery.trim()
      ? p.title.toLowerCase().includes(inStoreQuery.toLowerCase()) ||
        p.craftTechnique.toLowerCase().includes(inStoreQuery.toLowerCase())
      : true
  );

  const toggleFollow = () => {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowerCount((c) => c - 1);
    } else {
      setIsFollowing(true);
      setFollowerCount((c) => c + 1);
    }
  };

  const handleCustomiseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomiseSent(true);
    setTimeout(() => {
      setCustomiseSent(false);
      setCustomiseOpen(false);
      setCustomiseDetails("");
    }, 2500);
  };

  return (
    <div className="space-y-10 pb-20">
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-16 sm:-mt-20 pb-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <CraftImage
                src={store.logoUrl}
                alt={store.storeName}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#FBF8F2] shadow-craft bg-[#FBF8F2] shrink-0"
              />
              <div className="space-y-1 text-white sm:text-[#4A3728]">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#7C8B6F] text-white text-[10px] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Master Guild</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#B9613F] text-white text-[10px] font-semibold">
                    <span>90% Direct Split Atelier</span>
                  </span>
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

            {/* Atelier Meta & Follow CTA */}
            <div className="flex flex-wrap items-center gap-3 text-xs w-full md:w-auto">
              <div className="p-3 bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] shadow-sm text-center flex-1 sm:flex-initial">
                <span className="font-serif text-lg font-bold text-[#4A3728] block">
                  ★ {store.rating}
                </span>
                <span className="text-[10px] text-[#7A6A5A]">
                  {store.totalReviews} Collector Reviews
                </span>
              </div>

              <div className="p-3 bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] shadow-sm text-center flex-1 sm:flex-initial">
                <span className="font-serif text-lg font-bold text-[#4A3728] block">
                  {store.yearsActive} Yrs
                </span>
                <span className="text-[10px] text-[#7A6A5A]">Lineage</span>
              </div>

              {/* Follow Button */}
              <button
                onClick={toggleFollow}
                className={`px-5 py-3 rounded-craft text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm flex-1 sm:flex-initial ${
                  isFollowing
                    ? "bg-[#7C8B6F] text-white"
                    : "bg-[#B9613F] hover:bg-[#A35334] text-white"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFollowing ? "fill-white" : ""}`} />
                <span>{isFollowing ? "Following Atelier" : `Follow (${followerCount})`}</span>
              </button>

              {/* Bespoke Enquiry Trigger */}
              <button
                onClick={() => setCustomiseOpen(true)}
                className="px-4 py-3 rounded-craft bg-white border border-[#E3D8C6] text-[#4A3728] hover:bg-[#F6F0E6] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                title="Request Custom Work"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B9613F]" />
                <span className="hidden sm:inline">Commission Piece</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex border-b border-[#E3D8C6] overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab("catalog")}
            className={`py-3 px-5 border-b-2 whitespace-nowrap transition-all ${
              activeTab === "catalog"
                ? "border-[#B9613F] text-[#B9613F]"
                : "border-transparent text-[#7A6A5A] hover:text-[#4A3728]"
            }`}
          >
            Handcrafted Catalog ({allStoreProducts.length})
          </button>
          <button
            onClick={() => setActiveTab("heritage")}
            className={`py-3 px-5 border-b-2 whitespace-nowrap transition-all ${
              activeTab === "heritage"
                ? "border-[#B9613F] text-[#B9613F]"
                : "border-transparent text-[#7A6A5A] hover:text-[#4A3728]"
            }`}
          >
            Atelier Heritage & Studio
          </button>
          <button
            onClick={() => setActiveTab("techniques")}
            className={`py-3 px-5 border-b-2 whitespace-nowrap transition-all ${
              activeTab === "techniques"
                ? "border-[#B9613F] text-[#B9613F]"
                : "border-transparent text-[#7A6A5A] hover:text-[#4A3728]"
            }`}
          >
            Craft Techniques & GI Materials
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`py-3 px-5 border-b-2 whitespace-nowrap transition-all ${
              activeTab === "reviews"
                ? "border-[#B9613F] text-[#B9613F]"
                : "border-transparent text-[#7A6A5A] hover:text-[#4A3728]"
            }`}
          >
            Collector Reviews ({store.totalReviews})
          </button>
        </div>

        {/* TAB 1: CATALOG */}
        {activeTab === "catalog" && (
          <div className="space-y-6">
            {/* In-Store Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#FBF8F2] p-4 rounded-craft border border-[#E3D8C6]">
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  value={inStoreQuery}
                  onChange={(e) => setInStoreQuery(e.target.value)}
                  placeholder={`Search within ${store.storeName}...`}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-[#E3D8C6] rounded-craft text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <Search className="w-3.5 h-3.5 text-[#7A6A5A] absolute left-3 top-2.5" />
              </div>
              <span className="text-xs text-[#7A6A5A]">
                Showing <strong className="text-[#4A3728]">{filteredProducts.length}</strong> creations
              </span>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: HERITAGE & STUDIO */}
        {activeTab === "heritage" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-8 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
                Generational Lineage
              </span>
              <h2 className="font-serif text-3xl font-normal text-[#4A3728]">
                {store.tagline}
              </h2>
              <div className="prose text-xs sm:text-sm text-[#7A6A5A] leading-relaxed space-y-4">
                <p>{store.brandStory}</p>
                <p>
                  Our workshop in {store.city}, {store.state} has maintained these techniques through
                  familial oral traditions. Every raw material is collected seasonally: from mountain
                  harda seeds and wild madder roots to pure beeswax gathered from surrounding forests.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E3D8C6] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-[#7A6A5A] block">Established</span>
                  <span className="font-semibold text-[#4A3728]">{store.yearsActive} Years Ago</span>
                </div>
                <div>
                  <span className="text-[#7A6A5A] block">Workshop Guild</span>
                  <span className="font-semibold text-[#4A3728]">{store.craftTradition}</span>
                </div>
                <div>
                  <span className="text-[#7A6A5A] block">Social Dispatch</span>
                  <span className="font-semibold text-[#B9613F]">{store.instagramHandle}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-4">
              <h3 className="font-serif text-base font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-2">
                Atelier Pledges
              </h3>
              <ul className="space-y-3 text-xs text-[#7A6A5A]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#7C8B6F] shrink-0 mt-0.5" />
                  <span>100% Handcrafted without industrial replication</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#7C8B6F] shrink-0 mt-0.5" />
                  <span>All plant dyes fermented organically in river water</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#7C8B6F] shrink-0 mt-0.5" />
                  <span>Cashfree Easy Split verified: 90% direct payout</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: CRAFT TECHNIQUES */}
        {activeTab === "techniques" && (
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-8 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7C8B6F]">
              Geographical Indication (GI) Provenance
            </span>
            <h2 className="font-serif text-3xl font-normal text-[#4A3728]">
              Techniques of {store.craftTradition}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#7A6A5A] leading-relaxed">
              <div className="p-4 bg-white border border-[#E3D8C6] rounded-craft space-y-2">
                <h3 className="font-serif text-base font-semibold text-[#4A3728]">1. Material Integrity</h3>
                <p>
                  No synthetic nylon blends or chemical aniline dyes are ever permitted into this workshop.
                  Fabrics are organic handspun cottons or Ahinsa non-violent silks, and metals are recycled
                  copper-tin bell metal alloys.
                </p>
              </div>
              <div className="p-4 bg-white border border-[#E3D8C6] rounded-craft space-y-2">
                <h3 className="font-serif text-base font-semibold text-[#4A3728]">2. Hand Stamped / Cast</h3>
                <p>
                  Every line is either stamped with seasoned teak wood blocks carved by master chippas or
                  rolled with pure beeswax threads. Hand-built wood-fired kilns supply authentic earthen patinas.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: REVIEWS */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <div>
                <h3 className="font-serif text-2xl text-[#4A3728]">Patron Reflections</h3>
                <p className="text-xs text-[#7A6A5A]">
                  Verified buyers who have welcomed {store.storeName}&apos;s work into their homes.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_REVIEWS.map((r) => (
                <div key={r.id} className="p-5 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#4A3728]">{r.customerName}</p>
                      <p className="text-[10px] text-[#7A6A5A]">{r.customerCity}</p>
                    </div>
                    <div className="flex text-[#B9613F]">
                      {[...Array(r.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#B9613F]" />
                      ))}
                    </div>
                  </div>
                  <p className="font-serif text-sm font-semibold text-[#4A3728]">&quot;{r.title}&quot;</p>
                  <p className="text-xs text-[#7A6A5A] leading-relaxed">{r.comment}</p>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#7C8B6F] font-semibold pt-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Handcrafted Purchase</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* BESPOKE COMMISSION MODAL */}
      {customiseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-lg w-full p-6 space-y-4 shadow-craft-modal">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <h3 className="font-serif text-lg font-semibold text-[#4A3728]">
                Commission a Piece with {store.storeName}
              </h3>
              <button onClick={() => setCustomiseOpen(false)} className="text-[#4A3728]">
                ✕
              </button>
            </div>

            {customiseSent ? (
              <div className="text-center py-6 space-y-2">
                <Check className="w-8 h-8 text-[#7C8B6F] mx-auto" />
                <h4 className="font-serif text-base font-semibold text-[#4A3728]">
                  Commission Enquiry Submitted!
                </h4>
                <p className="text-xs text-[#7A6A5A]">
                  The master artisan collective has received your request and will reply through your
                  account dashboard with custom quote and crafting timelines.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCustomiseSubmit} className="space-y-4 text-xs">
                <p className="text-[#7A6A5A]">
                  Describe your custom sizing, specific natural dye hues, or wedding ceremony motifs
                  needed from {store.storeName}:
                </p>
                <textarea
                  required
                  rows={4}
                  value={customiseDetails}
                  onChange={(e) => setCustomiseDetails(e.target.value)}
                  placeholder="e.g. Would love a 7-meter Chanderi saree in forest sage and madder red..."
                  className="w-full p-3 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setCustomiseOpen(false)}
                    className="px-4 py-2 border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334]"
                  >
                    Transmit to Maker
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
