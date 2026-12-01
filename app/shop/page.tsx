"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  Sparkles,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { getAllProducts } from "@/lib/db/mock-data";
import { ProductCard } from "@/components/craft/ProductCard";
import { SITE_NAME } from "@/config/site";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "all";
  const initialRegion = searchParams.get("region") || "all";

  const allProducts = useMemo(() => getAllProducts(), []);

  // Filter States
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedRegion, setSelectedRegion] = useState(initialRegion);
  const [priceRange, setPriceRange] = useState<string>("all");
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyCustomisable, setOnlyCustomisable] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return allProducts
      .filter((p) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            p.title.toLowerCase().includes(q) ||
            p.craftTechnique.toLowerCase().includes(q) ||
            p.material.toLowerCase().includes(q) ||
            p.originRegion.toLowerCase().includes(q) ||
            (p.store?.storeName && p.store.storeName.toLowerCase().includes(q));
          if (!matches) return false;
        }

        // Category
        if (selectedCategory !== "all" && p.category?.slug !== selectedCategory) {
          return false;
        }

        // Region
        if (selectedRegion !== "all") {
          const reg = selectedRegion.toLowerCase();
          if (!p.originRegion.toLowerCase().includes(reg)) return false;
        }

        // Price Range
        if (priceRange === "under-2000" && p.price >= 2000) return false;
        if (priceRange === "2000-4000" && (p.price < 2000 || p.price > 4000)) return false;
        if (priceRange === "above-4000" && p.price <= 4000) return false;

        // Rating
        if (minRating > 0 && p.rating < minRating) return false;

        // Customisable
        if (onlyCustomisable && !p.isCustomisable) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating-desc") return b.rating - a.rating;
        return 0; // default featured
      });
  }, [
    allProducts,
    searchQuery,
    selectedCategory,
    selectedRegion,
    priceRange,
    minRating,
    onlyCustomisable,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedRegion("all");
    setPriceRange("all");
    setMinRating(0);
    setOnlyCustomisable(false);
    setSortBy("featured");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#B9613F] uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Indian Handcrafted Heritage</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A3728]">
          The Artisanal Catalogue
        </h1>
        <p className="text-sm text-[#7A6A5A] max-w-2xl">
          Browse verified handmade treasures crafted by generational master artisans across India.
          Directly supporting maker communities with transparent 90% payout splits.
        </p>
      </div>

      {/* Main Layout: Filters Sidebar + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* DESKTOP FILTERS SIDEBAR */}
        <aside className="hidden lg:block bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-6 sticky top-28">
          <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
            <span className="font-serif text-lg font-semibold text-[#4A3728]">Refine Crafts</span>
            <button
              onClick={resetFilters}
              className="text-xs text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 font-medium"
            >
              <RefreshCw className="w-3 h-3" />
              Reset all
            </button>
          </div>

          {/* Search within shop */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5A]">
              Keyword Search
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Silk, Bell Metal, Teak..."
              className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3D8C6] rounded-craft-sm text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
            />
          </div>

          {/* Craft Discipline */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5A]">
              Discipline / Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3D8C6] rounded-craft-sm text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
            >
              <option value="all">All Disciplines</option>
              <option value="textiles">Handloom & Textiles</option>
              <option value="pottery">Terracotta & Clayware</option>
              <option value="brass-metal">Dhokra & Brass Craft</option>
              <option value="wood-cane">Woodcraft & Bamboo</option>
              <option value="paintings">Madhubani & Folk Art</option>
              <option value="jewellery">Tribal & Silver Filigree</option>
            </select>
          </div>

          {/* Craft Region */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5A]">
              Origin Region
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3D8C6] rounded-craft-sm text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
            >
              <option value="all">All India</option>
              <option value="kutch">Kutch, Gujarat</option>
              <option value="madhubani">Madhubani, Bihar</option>
              <option value="bastar">Bastar, Chhattisgarh</option>
              <option value="jaipur">Jaipur, Rajasthan</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5A]">
              Price Range
            </label>
            <div className="space-y-1.5 text-xs text-[#4A3728]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "all"}
                  onChange={() => setPriceRange("all")}
                  className="accent-[#B9613F]"
                />
                <span>All Prices</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "under-2000"}
                  onChange={() => setPriceRange("under-2000")}
                  className="accent-[#B9613F]"
                />
                <span>Under ₹2,000</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "2000-4000"}
                  onChange={() => setPriceRange("2000-4000")}
                  className="accent-[#B9613F]"
                />
                <span>₹2,000 – ₹4,000</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "above-4000"}
                  onChange={() => setPriceRange("above-4000")}
                  className="accent-[#B9613F]"
                />
                <span>Above ₹4,000</span>
              </label>
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5A]">
              Minimum Rating
            </label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3D8C6] rounded-craft-sm text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
            >
              <option value={0}>Any Rating</option>
              <option value={4.8}>★ 4.8 & Above</option>
              <option value={4.9}>★ 4.9 & Above</option>
              <option value={5.0}>★ 5.0 Perfect Only</option>
            </select>
          </div>

          {/* Customisable checkbox */}
          <div className="pt-2 border-t border-[#E3D8C6]">
            <label className="flex items-center gap-2 text-xs font-medium text-[#4A3728] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyCustomisable}
                onChange={(e) => setOnlyCustomisable(e.target.checked)}
                className="rounded accent-[#B9613F]"
              />
              <span>Customisable Orders Only</span>
            </label>
          </div>
        </aside>

        {/* PRODUCTS AREA */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Bar: Results Count + Sort + Mobile Filter Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#FBF8F2] p-4 rounded-craft border border-[#E3D8C6]">
            <div className="text-xs text-[#7A6A5A]">
              Showing <span className="font-bold text-[#4A3728]">{filteredProducts.length}</span> authentic creations
            </div>

            <div className="flex items-center gap-3">
              {/* Mobile Filter Trigger */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-[#E3D8C6] rounded-craft-sm text-xs font-semibold text-[#4A3728]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              {/* Sort By */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#7A6A5A] whitespace-nowrap hidden sm:inline">
                  Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 bg-white border border-[#E3D8C6] rounded-craft-sm text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                >
                  <option value="featured">Curated & Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Filter Pills */}
          {(selectedCategory !== "all" ||
            selectedRegion !== "all" ||
            priceRange !== "all" ||
            minRating > 0 ||
            onlyCustomisable ||
            searchQuery) && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#7A6A5A]">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B9613F]/10 text-[#B9613F] text-xs font-medium">
                  &quot;{searchQuery}&quot;
                  <button onClick={() => setSearchQuery("")}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedCategory !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B9613F]/10 text-[#B9613F] text-xs font-medium">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedRegion !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B9613F]/10 text-[#B9613F] text-xs font-medium">
                  Region: {selectedRegion}
                  <button onClick={() => setSelectedRegion("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {priceRange !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B9613F]/10 text-[#B9613F] text-xs font-medium">
                  Price: {priceRange}
                  <button onClick={() => setPriceRange("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {onlyCustomisable && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B9613F]/10 text-[#B9613F] text-xs font-medium">
                  Customisable
                  <button onClick={() => setOnlyCustomisable(false)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-[#7A6A5A] underline hover:text-[#B9613F]"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] space-y-4">
              <p className="font-serif text-2xl text-[#4A3728]">
                No handcrafted pieces found matching these filters
              </p>
              <p className="text-xs text-[#7A6A5A] max-w-md mx-auto">
                Try loosening your filters, changing regions, or resetting to browse our entire
                collection of authentic artisanal creations.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-medium hover:bg-[#A35334] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE FILTER MODAL */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm lg:hidden">
          <div className="w-full max-w-xs bg-[#FBF8F2] h-full p-6 space-y-6 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <span className="font-serif text-lg font-semibold text-[#4A3728]">Filter Crafts</span>
              <button onClick={() => setMobileFilterOpen(false)}>
                <X className="w-5 h-5 text-[#4A3728]" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-[#7A6A5A]">Discipline</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 bg-white border border-[#E3D8C6] rounded-craft-sm"
                >
                  <option value="all">All Disciplines</option>
                  <option value="textiles">Handloom & Textiles</option>
                  <option value="pottery">Terracotta & Clayware</option>
                  <option value="brass-metal">Dhokra & Brass Craft</option>
                  <option value="wood-cane">Woodcraft & Bamboo</option>
                  <option value="paintings">Madhubani & Folk Art</option>
                  <option value="jewellery">Tribal & Silver Filigree</option>
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#7A6A5A]">Price Range</label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full p-2 bg-white border border-[#E3D8C6] rounded-craft-sm"
                >
                  <option value="all">All Prices</option>
                  <option value="under-2000">Under ₹2,000</option>
                  <option value="2000-4000">₹2,000 – ₹4,000</option>
                  <option value="above-4000">Above ₹4,000</option>
                </select>
              </div>

              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-[#B9613F] text-white rounded-craft text-xs font-semibold"
              >
                Apply Filters ({filteredProducts.length} items)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center font-serif">Loading handcrafted catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
