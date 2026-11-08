"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Play,
  Heart,
  Share2,
  Sparkles,
  ShoppingBag,
  Volume2,
  VolumeX,
  MapPin,
  Check,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { getAllProducts } from "@/lib/db/mock-data";
import { useCart } from "@/lib/store/cart-store";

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
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      taggedProduct: products[0],
    },
    {
      id: 2,
      title: "Pouring molten 1200°C bell metal into beeswax molds",
      craft: "Dhokra Lost-Wax",
      artisan: "Shankar Baghel",
      location: "Kondagaon, Chhattisgarh",
      views: "21.8k",
      likes: 1250,
      image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80",
      taggedProduct: products[10],
    },
    {
      id: 3,
      title: "Fine-line Kachni bird feathers painted with a bamboo twig",
      craft: "Mithila Folk Painting",
      artisan: "Sunita Devi Jha",
      location: "Jitwarpur, Bihar",
      views: "18.5k",
      likes: 960,
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
      taggedProduct: products[5],
    },
    {
      id: 4,
      title: "Shaping quartz powder dough for lead-free Blue Pottery",
      craft: "Jaipur Blue Pottery",
      artisan: "Rameshwar Prajapat",
      location: "Kot Jewar, Rajasthan",
      views: "12.9k",
      likes: 710,
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
      taggedProduct: products[15],
    },
  ];

  const currentReel = reels[activeReelIndex];

  const toggleLike = (id: number) => {
    setLikedReels((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleQuickAdd = (product: any) => {
    addToCart(product, 1);
    setAddedNotice(product.id);
    setTimeout(() => setAddedNotice(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="text-center space-y-1">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Craft In Motion
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Discover Reels • The Making
        </h1>
        <p className="text-xs text-[#7A6A5A]">
          Watch master craftspeople at work across India&apos;s living artisan clusters
        </p>
      </div>

      {/* Reel Player Container */}
      <div className="relative max-w-sm mx-auto aspect-[9/16] rounded-craft overflow-hidden border border-[#5E4633] bg-[#35261B] shadow-craft-modal">
        <img
          src={currentReel.image}
          alt={currentReel.title}
          className="w-full h-full object-cover"
        />

        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 flex flex-col justify-between p-4 text-white">
          {/* Top Controls */}
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-semibold text-[#E3D8C6]">
              {currentReel.craft}
            </span>
            <button
              onClick={() => setMuted(!muted)}
              className="p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Right Action Bar */}
          <div className="absolute right-4 bottom-24 flex flex-col items-center gap-4">
            <button
              onClick={() => toggleLike(currentReel.id)}
              className="flex flex-col items-center gap-1 group"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
                  likedReels.includes(currentReel.id)
                    ? "bg-[#B9613F] text-white"
                    : "bg-black/50 text-white hover:bg-black/70"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${
                    likedReels.includes(currentReel.id) ? "fill-white" : ""
                  }`}
                />
              </div>
              <span className="text-[10px] font-semibold">
                {currentReel.likes + (likedReels.includes(currentReel.id) ? 1 : 0)}
              </span>
            </button>

            <button
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70">
                <Share2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold">Share</span>
            </button>
          </div>

          {/* Bottom Info & Tagged Product */}
          <div className="space-y-3 pr-12">
            <div>
              <p className="font-serif text-sm font-semibold text-white leading-snug">
                {currentReel.title}
              </p>
              <p className="text-xs text-[#E3D8C6] mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#B9613F]" />
                {currentReel.artisan} • {currentReel.location}
              </p>
            </div>

            {/* Tagged Product Pill */}
            {currentReel.taggedProduct && (
              <div className="p-2.5 rounded-craft bg-white/95 backdrop-blur-md text-[#4A3728] flex items-center justify-between gap-3 shadow-lg">
                <img
                  src={currentReel.taggedProduct.images[0]}
                  alt=""
                  className="w-10 h-10 rounded-craft-sm object-cover border border-[#E3D8C6]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold truncate">
                    {currentReel.taggedProduct.title}
                  </p>
                  <p className="text-[10px] font-bold text-[#B9613F]">
                    {formatPrice(currentReel.taggedProduct.price)}
                  </p>
                </div>
                <button
                  onClick={() => handleQuickAdd(currentReel.taggedProduct)}
                  className={`p-2 rounded-craft-sm transition-all ${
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

      {/* Reel Switcher Buttons */}
      <div className="flex justify-center gap-2">
        {reels.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveReelIndex(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              activeReelIndex === idx ? "bg-[#B9613F] scale-125" : "bg-[#E3D8C6]"
            }`}
            aria-label={`Reel ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
