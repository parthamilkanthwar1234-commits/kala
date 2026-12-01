"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/lib/db/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/store/cart-store";
import { CraftImage } from "./CraftImage";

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

  const originCity = product.originRegion.split(",")[0];
  const studioLabel = product.store?.storeName || `${originCity} Collective`;

  return (
    <article className="group flex flex-col bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] overflow-hidden hover:border-[#B9613F] transition-colors duration-300">
      {/* Gallery Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#ECE3D2]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <CraftImage
            src={product.images[0]}
            alt={product.title}
            fallbackText={product.title}
            fallbackCraft={product.craftTechnique}
            className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
          />
        </Link>

        {/* Minimalist Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors border ${
            inWishlist
              ? "bg-[#B9613F] text-white border-[#B9613F]"
              : "bg-[#FBF8F2]/90 hover:bg-[#FBF8F2] text-[#4A3728] border-[#E3D8C6]"
          }`}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-3.5 h-3.5 ${inWishlist ? "fill-white" : ""}`} />
        </button>

        {/* Calm Customisable Paper Chip */}
        {product.isCustomisable && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-craft-sm bg-[#FBF8F2]/95 text-[#4A3728] border border-[#E3D8C6] text-[10px] font-medium tracking-wide">
            Made to Order
          </span>
        )}
      </div>

      {/* Editorial Product Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-[#7A6A5A]">
            <span className="truncate font-medium">{studioLabel}</span>
            <span className="shrink-0 pl-2">{originCity}</span>
          </div>

          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-serif text-[17px] font-semibold text-[#4A3728] group-hover:text-[#B9613F] transition-colors line-clamp-1 leading-snug">
              {product.title}
            </h3>
          </Link>

          <p className="text-xs text-[#7A6A5A] line-clamp-1">{product.craftTechnique}</p>
        </div>

        <div className="pt-3 border-t border-[#E3D8C6]/70 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[15px] font-semibold text-[#4A3728]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-[#7A6A5A] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={justAdded}
            className={`px-3 py-1.5 rounded-craft-sm text-xs font-medium flex items-center gap-1.5 transition-colors ${
              justAdded
                ? "bg-[#7C8B6F] text-white"
                : "bg-[#B9613F] hover:bg-[#A35334] text-white"
            }`}
            aria-label={`Add ${product.title} to bag`}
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
    </article>
  );
}
