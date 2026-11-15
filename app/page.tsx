"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Play,
  Award,
  HeartHandshake,
  Layers,
  Flame,
  Droplets,
  Sun,
  Compass,
} from "lucide-react";
import { SITE_NAME, SITE_CONFIG } from "@/config/site";
import { MOCK_CATEGORIES, MOCK_PRODUCTS, MOCK_STORES } from "@/lib/db/mock-data";
import { formatPrice } from "@/lib/utils";
import { ProductCard } from "@/components/craft/ProductCard";
import { CraftImage } from "@/components/craft/CraftImage";
import {
  ScrollProgressBar,
  ScrollReveal,
  ScrollStagger,
  StaggerItem,
  RotatingSeal,
  MarqueeTicker,
} from "@/components/motion/ScrollAnimations";

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 8);
  const [activeStoryStep, setActiveStoryStep] = useState(0);

  const ajrakhStorySteps = [
    {
      step: "01",
      title: "Saaj (River Washing)",
      hindi: "साज • शुद्ध जल प्रक्षालन",
      desc: "Desi organic cotton is soaked in castor oil, camel dung ash, and river water for 48 hours to soften fibers and open cellulose pores.",
      icon: Droplets,
    },
    {
      step: "02",
      title: "Harda (Myrobalan Tannin)",
      hindi: "हरडा • प्राकृतिक पीला लेप",
      desc: "Fabric is infused with crushed wild myrobalan nut tannins, turning it a pale lemon-gold, ready to react with natural iron black mordant.",
      icon: Layers,
    },
    {
      step: "03",
      title: "Rekh (Teak Block Carving)",
      hindi: "रेख • सागवान काष्ठ मुद्रण",
      desc: "Master carvers chisel seasoned teak blocks with 0.5mm geometric star motifs. Stamped with fermented scrap iron rust and jaggery molasses.",
      icon: Sparkles,
    },
    {
      step: "04",
      title: "Neel (Wild Indigo Ferment)",
      hindi: "नील • जीवित इंडिगो कुण्ड",
      desc: "Cloth is repeatedly submerged in living subterranean indigo vats fermented with wild dates, lime, and jaggery. Oxygen locks the deep Thar blue.",
      icon: Sun,
    },
  ];

  return (
    <div className="space-y-24 pb-20 relative selection:bg-[#B9613F]/20 selection:text-[#B9613F]">
      {/* Scroll Progress Bar at the Top */}
      <ScrollProgressBar />

      {/* 1. HERO SECTION: EDITORIAL CRAFT MAGAZINE AESTHETIC */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 border-b border-[#E3D8C6]">
        {/* Subtle decorative background watermark */}
        <div className="absolute right-0 top-10 pointer-events-none select-none opacity-[0.03] text-[#4A3728] font-serif text-[280px] leading-none -z-10">
          हस्त
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Typography & Intent */}
            <div className="lg:col-span-7 space-y-6">
              {/* Vernacular Heritage Badge */}
              <ScrollReveal delay={0.1}>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#B9613F]/10 border border-[#B9613F]/25 text-[#B9613F] text-xs font-semibold tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-[#B9613F] animate-ping" />
                  <span>कारीगरी की जीवित आत्मा • Verified Indian GI Heritage</span>
                </div>
              </ScrollReveal>

              {/* Editorial Headline */}
              <ScrollReveal delay={0.2}>
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-[#4A3728] leading-[1.06] tracking-tight">
                  Every thread spun with patience,{" "}
                  <span className="italic font-light text-[#B9613F] block sm:inline">
                    every bell cast in lost-wax.
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <p className="text-base sm:text-lg text-[#7A6A5A] max-w-xl leading-relaxed">
                  Hastkala is an artisan-first collective uniting India&apos;s living guild custodians—from
                  the desert indigo vats of Kutch to the Harappan bell-metal smiths of Bastar.
                  Directly owned by makers with transparent 90% split settlements.
                </p>
              </ScrollReveal>

              {/* Search with Craft Selector */}
              <ScrollReveal delay={0.4}>
                <div className="pt-2">
                  <form
                    action="/shop"
                    method="GET"
                    className="flex flex-col sm:flex-row gap-3 max-w-xl bg-[#FBF8F2] p-2 rounded-craft border border-[#E3D8C6] shadow-craft hover:border-[#B9613F] transition-colors"
                  >
                    <input
                      type="text"
                      name="q"
                      placeholder="Search authentic craft (e.g. Ajrakh, Dhokra, Madhubani, Blue Pottery)..."
                      className="flex-1 px-4 py-2.5 bg-transparent text-[#4A3728] text-sm focus:outline-none placeholder-[#7A6A5A]/70"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#B9613F] text-white rounded-craft-sm text-sm font-medium hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>Explore Craft</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </ScrollReveal>

              {/* Craft Tag Chips */}
              <ScrollReveal delay={0.5}>
                <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#7A6A5A]">
                  <span className="font-semibold text-[#4A3728]">Living Guilds:</span>
                  {[
                    { name: "Kutch Ajrakh", q: "Ajrakh" },
                    { name: "Mithila Folk", q: "Madhubani" },
                    { name: "Bastar Dhokra", q: "Dhokra" },
                    { name: "Jaipur Blue Clay", q: "Pottery" },
                    { name: "Chanderi Silk", q: "Textiles" },
                  ].map((craft, i) => (
                    <Link
                      key={i}
                      href={`/shop?q=${craft.q}`}
                      className="px-3 py-1 rounded-full bg-[#FBF8F2] border border-[#E3D8C6] hover:border-[#B9613F] hover:text-[#B9613F] transition-colors"
                    >
                      {craft.name}
                    </Link>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Asymmetric Artisanal Visual Showcase */}
            <div className="lg:col-span-5 relative">
              {/* Rotating Artisan Seal positioned on top-right */}
              <div className="absolute -top-10 -right-6 z-20 hidden sm:block">
                <RotatingSeal />
              </div>

              <ScrollReveal delay={0.3} yOffset={35}>
                <div className="relative rounded-craft overflow-hidden border border-[#E3D8C6] shadow-craft bg-[#ECE3D2] group">
                  <CraftImage
                    src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80"
                    alt="Authentic Indian Handloom Weaving & Block Print"
                    fallbackText="Authentic Indian Handloom Textile"
                    fallbackCraft="Ajrakh Handblock"
                    className="w-full h-[420px]"
                    priority
                  />

                  {/* Gradient Overlay & Editorial Pull-Card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-between p-6 text-white">
                    <div className="flex justify-between items-start">
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] uppercase font-bold tracking-widest text-[#E3D8C6] border border-white/20">
                        GI Tagged • Kutch, Gujarat
                      </span>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-mono tracking-widest text-[#E3D8C6] block">
                        ATELIER ISMAIL MOHAMMAD KHATRI
                      </span>
                      <p className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug">
                        &quot;Color is not chemical. Color is living plants, river water, and sun.&quot;
                      </p>
                      <div className="pt-2 flex items-center justify-between border-t border-white/20 text-xs">
                        <span className="text-[#E3D8C6]">9th Generation Block Printer</span>
                        <Link
                          href="/product/handloom-modal-silk-ajrakh-saree"
                          className="text-[#E3D8C6] hover:text-white font-semibold underline flex items-center gap-1"
                        >
                          <span>View Saree</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Floating Transparent Split Stat Pill */}
              <ScrollReveal delay={0.5} yOffset={20}>
                <div className="mt-4 p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] shadow-sm flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#7C8B6F]/20 text-[#7C8B6F] flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-[#4A3728]">Transparent 90% Artisan Split</p>
                    <p className="text-[#7A6A5A]">
                      Direct settlement into rural master craftspeople&apos;s verified bank accounts.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RUNNING MARQUEE TICKER (Authentic Heritage Mantras) */}
      <MarqueeTicker />

      {/* 3. ARCHIVAL CRAFT CATEGORIES (Editorial Gallery Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-10 gap-2 border-b border-[#E3D8C6] pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
                Index of Disciplines • भारतीय शिल्प सूची
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
                The Handcrafted Disciplines
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 group"
            >
              <span>Explore all curated works</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollStagger staggerDelay={0.07} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_CATEGORIES.map((cat, idx) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group flex flex-col bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] overflow-hidden hover:border-[#B9613F] transition-all hover:shadow-craft"
              >
                <div className="relative h-40 overflow-hidden bg-[#ECE3D2]">
                  <CraftImage
                    src={cat.imageUrl}
                    alt={cat.name}
                    fallbackText={cat.name}
                    fallbackCraft={cat.name}
                    className="w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white px-2 py-0.5 rounded-craft-sm text-[10px] font-mono">
                    0{idx + 1}
                  </div>
                </div>
                <div className="p-3 text-center flex-1 flex flex-col justify-between space-y-1">
                  <h3 className="font-serif text-sm font-semibold text-[#4A3728] group-hover:text-[#B9613F] transition-colors leading-tight">
                    {cat.name}
                  </h3>
                  <span className="text-[11px] text-[#7A6A5A]">
                    {cat.itemCount} certified pieces
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </section>

      {/* 4. MASTER ARTISAN CURATIONS (Flagship Artifacts) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-10 gap-2 border-b border-[#E3D8C6] pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#7C8B6F]">
                Direct From The Ateliers • प्रमुख शिल्पकला
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
                Featured Masterworks
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 group"
            >
              <span>View full collection</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollStagger staggerDelay={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </ScrollStagger>
      </section>

      {/* 5. INTERACTIVE "MADE BY STORY" (Step-by-Step Ajrakh Provenance) */}
      <section className="bg-[#FBF8F2] border-y border-[#E3D8C6] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Process Stage */}
            <div className="lg:col-span-6 relative">
              <ScrollReveal>
                <div className="relative rounded-craft overflow-hidden border border-[#E3D8C6] shadow-craft bg-[#ECE3D2]">
                  <CraftImage
                    src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80"
                    alt="Ajrakh Handblock Printing Provenance"
                    fallbackText="16-Stage Ajrakh Crafting"
                    fallbackCraft="Ajrakhpur, Kutch"
                    className="w-full h-[450px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <Award className="w-4 h-4 text-[#B9613F]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#E3D8C6]">
                        Preserved for 9 Generations
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-white">
                      The Living Alchemy of Ajrakhpur
                    </h3>
                    <p className="text-xs text-[#E3D8C6]/80 mt-1">
                      Washed in fresh river water and dried under the desert winter sun.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Interactive Step Selector */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal>
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
                    The “Made By Story” • शिल्प की यात्रा
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] leading-tight">
                    16 Stages, 20 Days, One Sacred Ajrakh Textile
                  </h2>
                  <p className="text-xs sm:text-sm text-[#7A6A5A] leading-relaxed">
                    Ajrakh isn&apos;t printed in hours. It is an ancient dialogue between river water, teak wood
                    stamps, wild indigo fermentation, and desert sun. Click each stage to understand the human hand behind the craft:
                  </p>
                </div>
              </ScrollReveal>

              {/* Clickable Stages List */}
              <div className="space-y-3 pt-2">
                {ajrakhStorySteps.map((st, idx) => {
                  const Icon = st.icon;
                  const isActive = activeStoryStep === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveStoryStep(idx)}
                      className={`p-4 rounded-craft border cursor-pointer transition-all ${
                        isActive
                          ? "bg-white border-[#B9613F] shadow-sm"
                          : "bg-transparent border-[#E3D8C6] hover:bg-white/60"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-mono font-bold transition-colors ${
                            isActive
                              ? "bg-[#B9613F] text-white"
                              : "bg-[#ECE3D2] text-[#7A6A5A]"
                          }`}
                        >
                          {st.step}
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-baseline justify-between">
                            <h4 className="font-serif text-base font-semibold text-[#4A3728]">
                              {st.title}
                            </h4>
                            <span className="text-[11px] text-[#7C8B6F] font-medium hidden sm:inline">
                              {st.hindi}
                            </span>
                          </div>
                          <p className="text-xs text-[#7A6A5A] leading-relaxed">
                            {st.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <ScrollReveal delay={0.3}>
                <div className="pt-2 flex items-center gap-4">
                  <Link
                    href="/artisan/ajrakhpur-heritage"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-craft bg-[#B9613F] text-white text-xs font-semibold hover:bg-[#A35334] transition-colors shadow-craft"
                  >
                    <span>Visit Master Ismail&apos;s Storefront</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/shop?q=Ajrakh"
                    className="text-xs font-semibold text-[#4A3728] hover:text-[#B9613F] underline"
                  >
                    View Ajrakh Collection
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE LIVING CUSTODIANS (Artisan Collectives) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-10 gap-2 border-b border-[#E3D8C6] pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#7C8B6F]">
                The Custodians of Heritage • शिल्पकार घराने
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
                Featured Artisan Ateliers
              </h2>
            </div>
            <Link
              href="/artisans"
              className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 group"
            >
              <span>Meet all master artisans</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollStagger staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_STORES.map((store) => (
            <StaggerItem key={store.id}>
              <div className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-5 flex flex-col justify-between hover:shadow-craft transition-all hover:border-[#B9613F] h-full space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={store.logoUrl}
                      alt={store.storeName}
                      className="w-12 h-12 rounded-full object-cover border border-[#E3D8C6]"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#4A3728] leading-tight">
                        {store.storeName}
                      </h3>
                      <p className="text-xs text-[#7A6A5A] flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#B9613F]" />
                        {store.city}, {store.state}
                      </p>
                    </div>
                  </div>

                  <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#7C8B6F]/15 text-[#4A3728] text-[11px] font-semibold border border-[#7C8B6F]/25">
                    {store.craftTradition}
                  </div>

                  <p className="text-xs text-[#7A6A5A] line-clamp-3 leading-relaxed">
                    {store.brandStory}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E3D8C6] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#4A3728]">
                    ★ {store.rating} ({store.totalReviews} patrons)
                  </span>
                  <Link
                    href={`/artisan/${store.slug}`}
                    className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1"
                  >
                    <span>Visit Store</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </section>

      {/* 7. DISCOVER REELS (Craft In Motion) */}
      <section className="bg-[#4A3728] text-[#F6F0E6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2 border-b border-[#5E4633] pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
                  Artisans At Work • शिल्प साधना
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FBF8F2] mt-1">
                  Discover Reels • The Hands Behind The Craft
                </h2>
              </div>
              <Link
                href="/discover"
                className="text-xs font-semibold text-[#E3D8C6] hover:text-white flex items-center gap-1"
              >
                <span>Watch full reels feed</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                title: "16-stage Ajrakh resist dyeing in flowing river water",
                time: "0:45",
                craft: "Block Print",
                img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Pouring molten 1200°C bell metal into beeswax molds",
                time: "0:30",
                craft: "Dhokra Lost-Wax",
                img: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Fine-line Kachni bird feathers painted with a bamboo twig",
                time: "0:52",
                craft: "Mithila Folk",
                img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Shaping quartz powder dough for lead-free Blue Pottery",
                time: "0:38",
                craft: "Jaipur Pottery",
                img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=600&q=80",
              },
            ].map((reel, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.08}>
                <div className="group relative rounded-craft overflow-hidden border border-[#5E4633] bg-[#35261B] aspect-[9/14] cursor-pointer">
                  <CraftImage
                    src={reel.img}
                    alt={reel.title}
                    fallbackText={reel.title}
                    fallbackCraft={reel.craft}
                    className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-between p-3.5">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-medium text-[#E3D8C6]">
                        {reel.craft}
                      </span>
                      <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        <Play className="w-3.5 h-3.5 fill-white" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#FBF8F2] line-clamp-2 leading-snug">
                        {reel.title}
                      </p>
                      <span className="text-[10px] text-[#E3D8C6]/70 mt-1 block">
                        {reel.time} duration
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GEOGRAPHICAL CRAFT ATLAS (GI Regional Registry) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
              Living Guild Map • भौगोलिक उपदर्शन शिल्प
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728]">
              Geographical Indication (GI) Atlas
            </h2>
            <p className="text-xs sm:text-sm text-[#7A6A5A]">
              Every region in India holds an ancient craft protected by soil, climate, and generational memory.
              Click any cluster to discover authenticated works from certified masters.
            </p>
          </div>
        </ScrollReveal>

        <ScrollStagger staggerDelay={0.05} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {SITE_CONFIG.craftRegions.map((region, i) => (
            <StaggerItem key={i}>
              <Link
                href={`/shop?region=${encodeURIComponent(region.slug)}`}
                className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] hover:border-[#B9613F] transition-all hover:shadow-craft group text-left block"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B9613F]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{region.name}</span>
                </div>
                <p className="font-serif text-sm font-semibold text-[#4A3728] mt-1.5 group-hover:text-[#B9613F] transition-colors leading-snug">
                  {region.craft}
                </p>
                <span className="text-[11px] text-[#7A6A5A] mt-2 flex items-center gap-1 group-hover:text-[#B9613F]">
                  <span>Explore regional guild</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </section>
    </div>
  );
}
