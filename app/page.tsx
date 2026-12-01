"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ChevronRight, Play } from "lucide-react";
import {
  MOCK_CATEGORIES,
  MOCK_STORES,
  getAllProducts,
} from "@/lib/db/mock-data";
import { ProductCard } from "@/components/craft/ProductCard";
import { CraftImage } from "@/components/craft/CraftImage";
import { IndiaCraftAtlas } from "@/components/craft/IndiaCraftAtlas";
import {
  ScrollProgressBar,
  ScrollReveal,
  MarqueeTicker,
} from "@/components/motion/ScrollAnimations";

export default function HomePage() {
  const allProducts = useMemo(() => getAllProducts(), []);
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("all");
  const [activeStoryStep, setActiveStoryStep] = useState(0);

  const featuredProducts = useMemo(() => {
    const filtered =
      selectedDiscipline === "all"
        ? allProducts
        : allProducts.filter((p) => p.categoryId === selectedDiscipline);
    return filtered.slice(0, 8);
  }, [allProducts, selectedDiscipline]);

  const ajrakhStorySteps = [
    {
      step: "01",
      title: "Saaj · River Washing",
      desc: "Handspun desi cotton is soaked in castor oil, camel ash, and flowing river water for 48 hours so raw cellulose fibers soften cleanly to receive botanical dyes.",
    },
    {
      step: "02",
      title: "Harda · Myrobalan Tannin",
      desc: "Cloths are steeped in crushed wild myrobalan nut baths, imparting a pale lemon tint that reacts naturally with iron black mordant during stamping.",
    },
    {
      step: "03",
      title: "Rekh · Teak Relief Stamping",
      desc: "Master carvers chisel seasoned teakwood blocks with fine geometric star motifs and stamp the resist paste symmetrically along both fabric faces.",
    },
    {
      step: "04",
      title: "Neel · Living Indigo Vat",
      desc: "Stretched fabric enters subterranean indigo vats fermented with wild dates, lime, and jaggery. Morning oxygen fixes the signature Thar midnight blue.",
    },
  ];

  return (
    <div className="space-y-20 pb-8 relative">
      <ScrollProgressBar />

      {/* 1. EDITORIAL HERO: PHOTOGRAPHY & TYPOGRAPHY */}
      <section className="pt-8 pb-14 md:pt-12 md:pb-20 border-b border-[#E3D8C6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B9613F]">
                Verified Indian Craft Registry · Direct From Artisans
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-normal text-[#4A3728] leading-[1.06] tracking-tight">
                Every thread spun with patience,{" "}
                <span className="italic font-light text-[#B9613F]">
                  every form cast by hand.
                </span>
              </h1>

              <p className="text-[15px] sm:text-base text-[#7A6A5A] max-w-lg leading-relaxed">
                Hastkala connects independent master studios across India — from the desert indigo
                vats of Kutch to the lost-wax bell-metal foundries of Bastar — directly with patrons.
              </p>

              {/* Search Bar */}
              <div className="pt-1">
                <form
                  action="/shop"
                  method="GET"
                  className="flex flex-col sm:flex-row gap-2.5 max-w-lg bg-[#FBF8F2] p-1.5 rounded-craft border border-[#E3D8C6] focus-within:border-[#B9613F] transition-colors"
                >
                  <input
                    type="text"
                    name="q"
                    placeholder="Search Ajrakh, Madhubani, Dhokra, Blue Pottery..."
                    aria-label="Search handmade crafts"
                    className="flex-1 px-3.5 py-2.5 bg-transparent text-[#4A3728] text-sm focus:outline-none placeholder-[#7A6A5A]/75"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#B9613F] text-white rounded-craft-sm text-sm font-medium hover:bg-[#A35334] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>Explore Craft</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Clean Text Craft Shortcuts */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#7A6A5A] pt-1">
                <span className="font-semibold text-[#4A3728]">Living Clusters:</span>
                {[
                  { name: "Kutch Ajrakh", q: "Ajrakh" },
                  { name: "Mithila Folk Art", q: "Madhubani" },
                  { name: "Bastar Dhokra", q: "Dhokra" },
                  { name: "Jaipur Blue Pottery", q: "Pottery" },
                ].map((craft, idx) => (
                  <React.Fragment key={craft.q}>
                    <Link
                      href={`/shop?q=${craft.q}`}
                      className="hover:text-[#B9613F] underline decoration-[#E3D8C6] underline-offset-4 transition-colors"
                    >
                      {craft.name}
                    </Link>
                    {idx < 3 && <span className="text-[#E3D8C6]">/</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right Editorial Gallery Plate */}
            <div className="lg:col-span-6">
              <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-3 sm:p-4">
                <div className="rounded-craft-sm overflow-hidden aspect-[16/11] bg-[#ECE3D2]">
                  <CraftImage
                    src="/images/hero-ajrakh-craft.jpg"
                    alt="Kutchi master craftsman pressing a carved teak wood block dipped in indigo dye onto organic cotton"
                    className="w-full h-full"
                    priority
                  />
                </div>

                {/* High-Contrast Museum Caption Panel Beneath Photo */}
                <div className="pt-4 pb-1 px-1 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-[11px] font-medium uppercase tracking-widest text-[#B9613F]">
                      Atelier Ismail Mohammad Khatri · Ajrakhpur, Kutch
                    </div>
                    <p className="font-serif text-lg sm:text-xl text-[#4A3728] leading-snug">
                      &ldquo;Colour is not chemical. Colour is living plants, river water, and patient winter sun.&rdquo;
                    </p>
                  </div>
                  <Link
                    href="/product/handloom-modal-silk-ajrakh-saree"
                    className="text-xs font-semibold text-[#4A3728] hover:text-[#B9613F] inline-flex items-center gap-1.5 shrink-0 border-b border-[#B9613F] pb-0.5"
                  >
                    <span>View Ajrakh Saree</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUIET HERITAGE RIBBON */}
      <MarqueeTicker />

      {/* 3. CRAFT DISCIPLINES (CLEAN EDITORIAL GALLERY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2 border-b border-[#E3D8C6] pb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9613F]">
                Index of Disciplines
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
                The Six Craft Disciplines
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] inline-flex items-center gap-1 group"
            >
              <span>Browse full catalog</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {MOCK_CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group block space-y-2.5"
            >
              <div className="aspect-[4/5] rounded-craft overflow-hidden border border-[#E3D8C6] bg-[#ECE3D2] group-hover:border-[#B9613F] transition-colors">
                <CraftImage
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>
              <div className="space-y-0.5 px-0.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#7A6A5A]">
                  <span>0{idx + 1}</span>
                  <span>{cat.itemCount} works</span>
                </div>
                <h3 className="font-serif text-base font-medium text-[#4A3728] group-hover:text-[#B9613F] transition-colors leading-snug">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED MASTERWORKS WITH INSTANT DISCIPLINE FILTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4 border-b border-[#E3D8C6] pb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7C8B6F]">
                Direct From The Ateliers
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
                Featured Masterworks
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {[
                { id: "all", label: "All Works" },
                { id: "cat-textiles", label: "Textiles" },
                { id: "cat-paintings", label: "Folk Art" },
                { id: "cat-brass", label: "Dhokra Metal" },
                { id: "cat-pottery", label: "Blue Pottery" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedDiscipline(tab.id)}
                  className={`px-3.5 py-1.5 rounded-craft-sm border transition-colors ${
                    selectedDiscipline === tab.id
                      ? "bg-[#4A3728] text-[#FBF8F2] border-[#4A3728]"
                      : "bg-[#FBF8F2] text-[#4A3728] border-[#E3D8C6] hover:border-[#B9613F]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <Link
                href="/shop"
                className="ml-2 text-xs font-semibold text-[#B9613F] hover:text-[#A35334] inline-flex items-center gap-1"
              >
                <span>All 20 Works</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. THE "MADE BY STORY" PROVENANCE SPREAD */}
      <section className="bg-[#FBF8F2] border-y border-[#E3D8C6] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Asymmetric Workshop Photography */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white p-3 rounded-craft border border-[#E3D8C6]">
                <div className="aspect-[4/3] rounded-craft-sm overflow-hidden bg-[#ECE3D2]">
                  <CraftImage
                    src="/images/story-bagru-print.jpg"
                    alt="Master artisan stamping wooden blocks onto freshly dyed cloth in sunlit Rajasthan courtyard"
                    className="w-full h-full"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between gap-4 text-xs text-[#7A6A5A]">
                  <span>Hand-carved teak block registration in sunlit workshop</span>
                  <span className="font-mono text-[#B9613F] shrink-0">20 Days · 16 Stages</span>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-4 items-center bg-[#F6F0E6] p-3 rounded-craft border border-[#E3D8C6]">
                <div className="col-span-4 aspect-[4/3] rounded-craft-sm overflow-hidden border border-[#E3D8C6]">
                  <CraftImage
                    src="/images/story-ajrakh-workshop.jpg"
                    alt="Close up detail of indigo Ajrakh resist block print geometry"
                    className="w-full h-full"
                  />
                </div>
                <div className="col-span-8 space-y-1 pr-2">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#B9613F]">
                    Natural Botanical Vatting
                  </span>
                  <p className="text-xs text-[#4A3728] leading-relaxed">
                    Every resist star and trellis motif emerges only after dipping the printed yardage
                    into subterranean indigo vats and fresh flowing river water.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Chronicle Steps (Hairline Divider Architecture) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9613F]">
                  The &ldquo;Made By Story&rdquo;
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] leading-tight">
                  16 Stages, 20 Days, One Sacred Ajrakh Textile
                </h2>
                <p className="text-sm text-[#7A6A5A] leading-relaxed">
                  Unlike rapid screen-printed imitations, heritage block printing unfolds across weeks
                  of washing, mineral mordanting, teak carving, and sun curing.
                </p>
              </div>

              <div className="divide-y divide-[#E3D8C6] border-y border-[#E3D8C6]">
                {ajrakhStorySteps.map((st, idx) => {
                  const isActive = activeStoryStep === idx;
                  return (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setActiveStoryStep(idx)}
                      className={`w-full text-left py-4 px-2 flex items-start gap-4 transition-colors ${
                        isActive ? "bg-[#F6F0E6]/70" : "hover:bg-[#F6F0E6]/40"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold pt-0.5 ${
                          isActive ? "text-[#B9613F]" : "text-[#7A6A5A]"
                        }`}
                      >
                        {st.step}
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-serif text-lg font-medium text-[#4A3728]">
                            {st.title}
                          </h3>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isActive ? "rotate-90 text-[#B9613F]" : "text-[#7A6A5A]"
                            }`}
                          />
                        </div>
                        {isActive && (
                          <p className="text-xs sm:text-sm text-[#7A6A5A] leading-relaxed pt-0.5">
                            {st.desc}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-5">
                <Link
                  href="/artisan/ajrakhpur-heritage"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-craft bg-[#B9613F] text-white text-xs font-semibold hover:bg-[#A35334] transition-colors"
                >
                  <span>Visit Master Ismail&apos;s Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/shop?q=Ajrakh"
                  className="text-xs font-semibold text-[#4A3728] hover:text-[#B9613F] underline underline-offset-4"
                >
                  View Ajrakh Textiles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MASTER ARTISAN ATELIERS (2x2 EDITORIAL STUDIO SPREAD) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2 border-b border-[#E3D8C6] pb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7C8B6F]">
                Guild Custodians
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
                Featured Artisan Studios
              </h2>
            </div>
            <Link
              href="/artisans"
              className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] inline-flex items-center gap-1 group"
            >
              <span>Meet all studios</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_STORES.map((store) => (
            <article
              key={store.id}
              className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] hover:border-[#B9613F] transition-colors overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 relative min-h-[200px] bg-[#ECE3D2]">
                <CraftImage
                  src={store.logoUrl}
                  alt={store.storeName}
                  className="w-full h-full"
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#B9613F]">
                      {store.craftTradition}
                    </span>
                    <span className="text-[11px] font-medium text-[#4A3728]">
                      ★ {store.rating}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-[#4A3728] leading-tight">
                    {store.storeName}
                  </h3>

                  <p className="text-xs text-[#7A6A5A] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#B9613F]" />
                    <span>
                      {store.city}, {store.state} · {store.yearsActive} yrs heritage
                    </span>
                  </p>

                  <p className="text-xs sm:text-[13px] text-[#7A6A5A] leading-relaxed">
                    {store.brandStory}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E3D8C6] flex items-center justify-between">
                  <span className="text-[11px] text-[#7A6A5A]">
                    {store.totalReviews} verified patron orders
                  </span>
                  <Link
                    href={`/artisan/${store.slug}`}
                    className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] inline-flex items-center gap-1"
                  >
                    <span>Visit Storefront</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. DISCOVER REELS (CRAFT IN MOTION) */}
      <section className="bg-[#4A3728] text-[#F6F0E6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2 border-b border-[#5E4633] pb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E3D8C6]/80">
                Workshops In Motion
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FBF8F2] mt-1">
                Hands Behind The Craft
              </h2>
            </div>
            <Link
              href="/discover"
              className="text-xs font-semibold text-[#E3D8C6] hover:text-white inline-flex items-center gap-1"
            >
              <span>Open Discover Reels</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "16-stage Ajrakh block stamping & indigo resist",
                time: "0:45",
                craft: "Kutch Ajrakh",
                img: "/images/prod-ajrakh-saree.jpg",
              },
              {
                title: "Lost-wax molten bell metal casting by hand",
                time: "0:30",
                craft: "Bastar Dhokra",
                img: "/images/prod-dhokra-musician.jpg",
              },
              {
                title: "Bamboo-nib brushwork in Jitwarpur ateliers",
                time: "0:52",
                craft: "Mithila Folk Art",
                img: "/images/banner-mithila.jpg",
              },
              {
                title: "Glazed quartz pigment painting in Jaipur",
                time: "0:38",
                craft: "Blue Pottery",
                img: "/images/prod-blue-vase.jpg",
              },
            ].map((reel, idx) => (
              <Link
                key={idx}
                href="/discover"
                className="group relative rounded-craft overflow-hidden border border-[#5E4633] bg-[#35261B] aspect-[9/14] block"
              >
                <CraftImage
                  src={reel.img}
                  alt={reel.title}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent flex flex-col justify-between p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-wider font-medium text-[#E3D8C6] bg-black/55 px-2.5 py-0.5 rounded-craft-sm">
                      {reel.craft}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#FBF8F2]/20 backdrop-blur-sm flex items-center justify-center text-white border border-white/25">
                      <Play className="w-3.5 h-3.5 fill-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-serif text-[#FBF8F2] leading-snug">
                      {reel.title}
                    </p>
                    <span className="text-[10px] text-[#E3D8C6]/75 mt-1 block font-mono">
                      {reel.time} workshop dispatch
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE GEOGRAPHICAL CRAFT ATLAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9613F]">
              Regional Craft Geography
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728]">
              Geographical Indication (GI) India Atlas
            </h2>
            <p className="text-sm text-[#7A6A5A]">
              Explore living craft clusters pinned across the Indian subcontinent — shaped by river
              clay, regional botanical dyes, and generations of specialist guilds.
            </p>
          </div>
        </ScrollReveal>

        <IndiaCraftAtlas />
      </section>
    </div>
  );
}
