"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Check, MapPin, Sparkles } from "lucide-react";
import { Product } from "@/lib/db/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/store/cart-store";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isInWishlist, toggleWishlist } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div className="group flex flex-col bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] overflow-hidden hover:border-[#B9613F] transition-all duration-300 hover:shadow-craft">
      {/* Product Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[#ECE3D2]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            inWishlist
              ? "bg-[#B9613F] text-white"
              : "bg-white/80 hover:bg-white text-[#4A3728] backdrop-blur-sm"
          }`}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? "fill-white" : ""}`} />
        </button>

        {/* Customisable Badge */}
        {product.isCustomisable && (
          <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#4A3728]/85 text-[#F6F0E6] text-[10px] font-medium backdrop-blur-sm">
            Customisable
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          {/* Artisan & Region */}
          <div className="flex items-center justify-between text-[11px] text-[#7A6A5A]">
            <span className="truncate font-medium">{product.store?.storeName || product.craftTechnique}</span>
            <span className="flex items-center gap-0.5 shrink-0 text-[#B9613F]">
              <MapPin className="w-3 h-3" />
              {product.originRegion.split(",")[0]}
            </span>
          </div>

          {/* Product Title */}
          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-serif text-base font-semibold text-[#4A3728] group-hover:text-[#B9613F] transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>

          {/* Craft Technique Badge */}
          <p className="text-xs text-[#7A6A5A] line-clamp-1 italic">
            {product.craftTechnique}
          </p>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="pt-2 border-t border-[#E3D8C6]/60 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-[#4A3728]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-xs text-[#7A6A5A] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#7A6A5A] block">Incl. all taxes</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={justAdded}
            className={`px-3 py-1.5 rounded-craft-sm text-xs font-semibold flex items-center gap-1.5 transition-all ${
              justAdded
                ? "bg-[#7C8B6F] text-white"
                : "bg-[#B9613F] hover:bg-[#A35334] text-white active:scale-95"
            }`}
            aria-label="Add to cart"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
