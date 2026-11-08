import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  MapPin,
  ShieldCheck,
  Heart,
  ChevronRight,
  Play,
  Award,
} from "lucide-react";
import { SITE_NAME, SITE_CONFIG } from "@/config/site";
import { MOCK_CATEGORIES, MOCK_PRODUCTS, MOCK_STORES } from "@/lib/db/mock-data";
import { formatPrice } from "@/lib/utils";
import { ProductCard } from "@/components/craft/ProductCard";

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 8);
  const trendingProducts = MOCK_PRODUCTS.slice(8, 16);

  return (
    <div className="space-y-20 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 border-b border-[#E3D8C6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text & Search */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#B9613F]/10 border border-[#B9613F]/20 text-[#B9613F] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Pan-India Handcrafted Heritage • 90% Direct Artisan Payout</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-[#4A3728] leading-[1.08] tracking-tight">
                Generations of craft, <br />
                <span className="italic font-light text-[#B9613F]">straight from</span> the artisan&apos;s hands.
              </h1>

              <p className="text-base sm:text-lg text-[#7A6A5A] max-w-xl leading-relaxed">
                Connect directly with certified master weavers, folk artists, and metal sculptors across
                India. No middlemen, no machine duplicates—only soulful handcrafted pieces that tell a story.
              </p>

              {/* Quick Craft Search */}
              <div className="pt-2">
                <form
                  action="/shop"
                  method="GET"
                  className="flex flex-col sm:flex-row gap-3 max-w-xl bg-[#FBF8F2] p-2 rounded-craft border border-[#E3D8C6] shadow-craft"
                >
                  <input
                    type="text"
                    name="q"
                    placeholder="Search by craft (e.g. Ajrakh, Dhokra, Madhubani)..."
                    className="flex-1 px-4 py-2.5 bg-transparent text-[#4A3728] text-sm focus:outline-none placeholder-[#7A6A5A]/70"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#B9613F] text-white rounded-craft-sm text-sm font-medium hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Explore Craft</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Craft Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#7A6A5A]">
                <span className="font-medium text-[#4A3728]">Popular Crafts:</span>
                <Link
                  href="/shop?q=Ajrakh"
                  className="px-2.5 py-1 rounded-full bg-[#FBF8F2] border border-[#E3D8C6] hover:border-[#B9613F] hover:text-[#B9613F] transition-colors"
                >
                  Kutch Ajrakh
                </Link>
                <Link
                  href="/shop?q=Madhubani"
                  className="px-2.5 py-1 rounded-full bg-[#FBF8F2] border border-[#E3D8C6] hover:border-[#B9613F] hover:text-[#B9613F] transition-colors"
                >
                  Mithila Paintings
                </Link>
                <Link
                  href="/shop?q=Dhokra"
                  className="px-2.5 py-1 rounded-full bg-[#FBF8F2] border border-[#E3D8C6] hover:border-[#B9613F] hover:text-[#B9613F] transition-colors"
                >
                  Bastar Bell Metal
                </Link>
                <Link
                  href="/shop?q=Pottery"
                  className="px-2.5 py-1 rounded-full bg-[#FBF8F2] border border-[#E3D8C6] hover:border-[#B9613F] hover:text-[#B9613F] transition-colors"
                >
                  Jaipur Blue Pottery
                </Link>
              </div>
            </div>

            {/* Asymmetric Visual Showcase */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
              <div className="space-y-4">
                <div className="relative rounded-craft overflow-hidden border border-[#E3D8C6] shadow-craft group">
                  <img
                    src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=80"
                    alt="Ajrakh Handblock Saree"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#E3D8C6]">
                      Kutch, Gujarat
                    </span>
                    <p className="text-xs font-serif text-white font-medium">
                      Natural Indigo Block Weaves
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7C8B6F]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Fair Split Transparency</span>
                  </div>
                  <p className="text-xs text-[#7A6A5A]">
                    Every sale guarantees minimum 90% direct payout into the artisan&apos;s verified bank
                    account via Cashfree Easy Split.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="p-4 rounded-craft bg-[#7C8B6F]/10 border border-[#7C8B6F]/30 space-y-1">
                  <span className="font-serif text-2xl font-bold text-[#4A3728]">4,000+</span>
                  <p className="text-xs text-[#7A6A5A]">Years of unbroken lost-wax metal traditions</p>
                </div>

                <div className="relative rounded-craft overflow-hidden border border-[#E3D8C6] shadow-craft group">
                  <img
                    src="https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=700&q=80"
                    alt="Dhokra Bell Metal Cast"
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#E3D8C6]">
                      Bastar, Chhattisgarh
                    </span>
                    <p className="text-xs font-serif text-white font-medium">
                      Lost-Wax Harappan Bell Metal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CRAFT CATEGORIES BROWSE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
              Explore by Discipline
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
              Handcrafted Categories
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 group"
          >
            <span>View all 200+ crafts</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group flex flex-col bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] overflow-hidden hover:border-[#B9613F] transition-all hover:shadow-craft"
            >
              <div className="relative h-36 overflow-hidden bg-[#ECE3D2]">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-3 text-center flex-1 flex flex-col justify-between">
                <h3 className="font-serif text-sm font-semibold text-[#4A3728] group-hover:text-[#B9613F] transition-colors leading-tight">
                  {cat.name}
                </h3>
                <span className="text-[11px] text-[#7A6A5A] mt-1">
                  {cat.itemCount} items
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED HANDCRAFTED CURATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7C8B6F]">
              Direct From The Ateliers
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
              Master Artisan Curations
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 group"
          >
            <span>Browse Complete Catalog</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. "MADE BY STORY" TEASER (Ismail Khatri - Ajrakhpur) */}
      <section className="bg-[#FBF8F2] border-y border-[#E3D8C6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-craft overflow-hidden border border-[#E3D8C6] shadow-craft">
                <img
                  src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80"
                  alt="Ajrakh block printing process"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 sm:bottom-6 sm:right-6 bg-[#4A3728] text-[#F6F0E6] p-4 rounded-craft shadow-craft max-w-xs border border-[#5E4633]">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-4 h-4 text-[#B9613F]" />
                  <span className="text-xs font-semibold">National Award Artisan</span>
                </div>
                <p className="text-[11px] text-[#E3D8C6]/90">
                  Master Ismail Khatri • 9th Generation Ajrakhpur Block Printer
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
                The “Made By Story”
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A3728] leading-tight">
                16 Stages, 20 Days, One Sacred Ajrakh Textile
              </h2>
              <p className="text-sm sm:text-base text-[#7A6A5A] leading-relaxed">
                In the desert village of Ajrakhpur, Kutch, fabric isn&apos;t simply dyed—it undergoes a ritual
                of alchemy. Master Ismail uses natural madder roots, wild indigo, pomegranate peels, and
                river water. Carved teak wood stamps register perfectly on both sides of the cloth in a
                symphony of geometric stars.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/artisan/ajrakhpur-heritage"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-craft bg-[#B9613F] text-white text-xs font-medium hover:bg-[#A35334] transition-colors"
                >
                  <span>Explore Ajrakhpur Storefront</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop?craft=ajrakh"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-craft bg-[#F6F0E6] text-[#4A3728] text-xs font-medium border border-[#E3D8C6] hover:border-[#B9613F] transition-colors"
                >
                  <span>View Ajrakh Collection</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED ARTISAN ATELIERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7C8B6F]">
              Meet The Custodians
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] mt-1">
              Featured Artisan Collectives
            </h2>
          </div>
          <Link
            href="/artisans"
            className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 group"
          >
            <span>View All Master Artisans</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_STORES.map((store) => (
            <div
              key={store.id}
              className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-5 flex flex-col justify-between hover:shadow-craft transition-shadow"
            >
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

                <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#7C8B6F]/15 text-[#4A3728] text-[11px] font-medium border border-[#7C8B6F]/25">
                  {store.craftTradition}
                </div>

                <p className="text-xs text-[#7A6A5A] line-clamp-3 leading-relaxed">
                  {store.brandStory}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E3D8C6] flex items-center justify-between">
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
          ))}
        </div>
      </section>

      {/* 6. DISCOVER REELS STRIP */}
      <section className="bg-[#4A3728] text-[#F6F0E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 gap-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
                Artisans At Work
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FBF8F2] mt-1">
                Discover Reels • The Making
              </h2>
            </div>
            <Link
              href="/discover"
              className="text-xs font-semibold text-[#E3D8C6] hover:text-white flex items-center gap-1"
            >
              <span>Watch All Craft Videos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                title: "16-stage Ajrakh resist dyeing in flowing river water",
                time: "0:45",
                craft: "Block Print",
                img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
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
                img: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80",
              },
            ].map((reel, idx) => (
              <div
                key={idx}
                className="group relative rounded-craft overflow-hidden border border-[#5E4633] bg-[#35261B] aspect-[9/14] cursor-pointer"
              >
                <img
                  src={reel.img}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-3.5">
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
            ))}
          </div>
        </div>
      </section>

      {/* 7. REGIONAL CRAFT HERITAGE (GI MAP) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            India&apos;s Living Guilds
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728]">
            Geographical Craft Heritage
          </h2>
          <p className="text-xs sm:text-sm text-[#7A6A5A]">
            Every region in India holds an ancient craft protected by soil, climate, and ancestral
            memory. Discover works by their authentic birthplace.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {SITE_CONFIG.craftRegions.map((region, i) => (
            <Link
              key={i}
              href={`/shop?region=${encodeURIComponent(region.slug)}`}
              className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] hover:border-[#B9613F] transition-all hover:shadow-craft group text-left"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B9613F]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{region.name}</span>
              </div>
              <p className="font-serif text-sm font-semibold text-[#4A3728] mt-1.5 group-hover:text-[#B9613F] transition-colors leading-snug">
                {region.craft}
              </p>
              <span className="text-[11px] text-[#7A6A5A] mt-2 block flex items-center gap-1">
                <span>Browse regional artisans</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
