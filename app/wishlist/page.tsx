"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowLeft, Trash2 } from "lucide-react";
import { useCart } from "@/lib/store/cart-store";
import { MOCK_PRODUCTS } from "@/lib/db/mock-data";
import { ProductCard } from "@/components/craft/ProductCard";

export default function WishlistPage() {
  const { wishlistIds, toggleWishlist } = useCart();

  const wishlistedProducts = MOCK_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3D8C6] pb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B9613F]">
            Saved Artifacts
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Patron Wishlist
          </h1>
          <p className="text-xs text-[#7A6A5A] mt-1">
            Handcrafted pieces reserved in your personal heritage collection.
          </p>
        </div>

        <Link
          href="/shop"
          className="text-xs font-semibold text-[#7A6A5A] hover:text-[#B9613F] flex items-center gap-1.5 self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Exploring Craft</span>
        </Link>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-12 text-center space-y-4 max-w-xl mx-auto shadow-craft">
          <Heart className="w-12 h-12 text-[#E3D8C6] mx-auto" />
          <h2 className="font-serif text-2xl text-[#4A3728]">Your Wishlist is Empty</h2>
          <p className="text-xs text-[#7A6A5A] leading-relaxed">
            Discover master-crafted block print silks, bell metal Dhokra sculptures, or terracotta pottery and tap the heart icon to save pieces for later.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-block px-6 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] transition-colors"
            >
              Explore the Craft Directory
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-[#7A6A5A]">
            <span>Showing {wishlistedProducts.length} handcrafted items</span>
            <span className="text-[#7C8B6F] font-semibold">90% directly benefits master artisans</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
