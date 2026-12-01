"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Share2,
  ShoppingBag,
  Volume2,
  VolumeX,
  MapPin,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { getAllProducts } from "@/lib/db/mock-data";
import { useCart } from "@/lib/store/cart-store";
import { CraftImage } from "@/components/craft/CraftImage";

export default function DiscoverReelsPage() {
  const { addToCart } = useCart();
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [likedReels, setLikedReels] = useState<number[]>([]);
  const [muted, setMuted] = useState(true);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const products = getAllProducts();

  const reels = [
    {
      id: 1,
      title: "16-stage Ajrakh resist dyeing in flowing river water",
      craft: "Kutch Ajrakh",
      artisan: "Ismail Mohammad Khatri",
      location: "Ajrakhpur, Kutch",
      views: "14.2k",
      likes: 840,
      image: "/images/hero-ajrakh-craft.jpg",
      taggedProduct: products[0],
    },
    {
      id: 2,
      title: "Pouring molten bell metal into hand-coiled beeswax molds",
      craft: "Dhokra Lost-Wax",
      artisan: "Shankar Baghel",
      location: "Kondagaon, Chhattisgarh",
      views: "21.8k",
      likes: 1250,
      image: "/images/prod-dhokra-musician.jpg",
      taggedProduct: products[10],
    },
    {
      id: 3,
      title: "Fine-line Kachni birds painted delicately with a bamboo twig",
      craft: "Mithila Folk Painting",
      artisan: "Sunita Devi Jha",
      location: "Jitwarpur, Bihar",
      views: "18.5k",
      likes: 960,
      image: "/images/banner-mithila.jpg",
      taggedProduct: products[5],
    },
    {
      id: 4,
      title: "Painting cobalt oxide botanical vines on glazed quartz stoneware",
      craft: "Jaipur Blue Pottery",
      artisan: "Rameshwar Prajapat",
      location: "Kot Jewar, Rajasthan",
      views: "12.9k",
      likes: 710,
      image: "/images/prod-blue-vase.jpg",
      taggedProduct: products[15],
    },
  ];

  const currentReel = reels[activeReelIndex];

  const toggleLike = (id: number) => {
    setLikedReels((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleQuickAdd = (product: (typeof products)[number]) => {
    addToCart(product, 1);
    setAddedNotice(product.id);
    setTimeout(() => setAddedNotice(null), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <div className="text-center space-y-1.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Studio Chronicles
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Craft in Motion · Workshop Dispatches
        </h1>
        <p className="text-sm text-[#7A6A5A]">
          Look inside India&apos;s living craft clusters before welcoming a work home.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Reel Player Frame */}
        <div className="md:col-span-6">
          <div className="relative max-w-sm mx-auto aspect-[9/15] rounded-craft overflow-hidden border border-[#5E4633] bg-[#35261B]">
            <CraftImage
              src={currentReel.image}
              alt={currentReel.title}
              className="w-full h-full"
              priority
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 flex flex-col justify-between p-4 text-white">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-craft-sm bg-black/60 text-[11px] font-medium text-[#E3D8C6]">
                  {currentReel.craft}
                </span>
                <button
                  type="button"
                  onClick={() => setMuted(!muted)}
                  className="p-2 rounded-full bg-black/50 hover:bg-black/70"
                  aria-label={muted ? "Unmute sound" : "Mute sound"}
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

              <div className="absolute right-4 bottom-24 flex flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={() => toggleLike(currentReel.id)}
                  className="flex flex-col items-center gap-1"
                  aria-label="Like studio dispatch"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      likedReels.includes(currentReel.id)
                        ? "bg-[#B9613F] text-white"
                        : "bg-black/55 text-white hover:bg-black/75"
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedReels.includes(currentReel.id) ? "fill-white" : ""
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-medium">
                    {currentReel.likes + (likedReels.includes(currentReel.id) ? 1 : 0)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                  className="flex flex-col items-center gap-1"
                  aria-label="Share studio dispatch"
                >
                  <div className="w-10 h-10 rounded-full bg-black/55 flex items-center justify-center text-white hover:bg-black/75">
                    <Share2 className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-medium">Share</span>
                </button>
              </div>

              <div className="space-y-3 pr-12">
                <div>
                  <p className="font-serif text-base font-normal text-white leading-snug">
                    {currentReel.title}
                  </p>
                  <p className="text-xs text-[#E3D8C6] mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {currentReel.artisan} · {currentReel.location}
                  </p>
                </div>

                {currentReel.taggedProduct && (
                  <div className="p-2.5 rounded-craft bg-[#FBF8F2] text-[#4A3728] flex items-center justify-between gap-3 border border-[#E3D8C6]">
                    <Link href={`/product/${currentReel.taggedProduct.slug}`} className="flex items-center gap-2.5 flex-1 min-w-0">
                      <CraftImage
                        src={currentReel.taggedProduct.images[0]}
                        alt={currentReel.taggedProduct.title}
                        className="w-10 h-10 rounded-craft-sm border border-[#E3D8C6] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">
                          {currentReel.taggedProduct.title}
                        </p>
                        <p className="text-[11px] font-bold text-[#B9613F]">
                          {formatPrice(currentReel.taggedProduct.price)}
                        </p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(currentReel.taggedProduct)}
                      className={`p-2 rounded-craft-sm transition-colors ${
                        addedNotice === currentReel.taggedProduct.id
                          ? "bg-[#7C8B6F] text-white"
                          : "bg-[#B9613F] text-white hover:bg-[#A35334]"
                      }`}
                      aria-label="Add tagged piece"
                    >
                      {addedNotice === currentReel.taggedProduct.id ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ShoppingBag className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Reel Selector Queue */}
        <div className="md:col-span-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
            <h2 className="font-serif text-xl text-[#4A3728]">Workshop Dispatches</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveReelIndex((prev) => (prev - 1 + reels.length) % reels.length)
                }
                className="p-1.5 border border-[#E3D8C6] rounded-craft bg-[#FBF8F2] hover:border-[#B9613F]"
                aria-label="Previous reel"
              >
                <ChevronLeft className="w-4 h-4 text-[#4A3728]" />
              </button>
              <button
                type="button"
                onClick={() => setActiveReelIndex((prev) => (prev + 1) % reels.length)}
                className="p-1.5 border border-[#E3D8C6] rounded-craft bg-[#FBF8F2] hover:border-[#B9613F]"
                aria-label="Next reel"
              >
                <ChevronRight className="w-4 h-4 text-[#4A3728]" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {reels.map((r, idx) => {
              const active = idx === activeReelIndex;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveReelIndex(idx)}
                  className={`w-full text-left p-3 rounded-craft border flex items-center gap-3.5 transition-colors ${
                    active
                      ? "bg-[#FBF8F2] border-[#B9613F]"
                      : "bg-transparent border-[#E3D8C6] hover:bg-[#FBF8F2]"
                  }`}
                >
                  <CraftImage
                    src={r.image}
                    alt={r.title}
                    className="w-16 h-16 rounded-craft-sm shrink-0 border border-[#E3D8C6]"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#B9613F]">
                      {r.craft} · {r.views} views
                    </span>
                    <p className="font-serif text-base font-medium text-[#4A3728] line-clamp-1 mt-0.5">
                      {r.title}
                    </p>
                    <p className="text-xs text-[#7A6A5A] truncate">
                      {r.artisan} · {r.location}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
