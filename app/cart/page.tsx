"use client";

import React from "react";
import Link from "next/link";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Store,
} from "lucide-react";
import { useCart } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { SITE_NAME } from "@/config/site";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    shippingFee,
    total,
    itemsByStore,
    itemCount,
  } = useCart();

  const storeKeys = Object.keys(itemsByStore);
  const freeShippingThreshold = 2500;
  const progressToFreeShipping = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 bg-[#ECE3D2] text-[#B9613F] rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-sm text-[#7A6A5A] max-w-md mx-auto">
          Every piece in {SITE_NAME} is lovingly crafted by rural and urban master artisans across India.
          Discover a one-of-a-kind handmade creation to support their lineage.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-craft bg-[#B9613F] text-white text-sm font-semibold hover:bg-[#A35334] transition-colors"
        >
          <span>Explore Handcrafted Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="border-b border-[#E3D8C6] pb-4">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
          Artisan Shopping Bag ({itemCount} {itemCount === 1 ? "piece" : "pieces"})
        </h1>
        <p className="text-xs text-[#7A6A5A] mt-1">
          Items from {storeKeys.length} independent artisan {storeKeys.length === 1 ? "atelier" : "ateliers"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT: Multi-Seller Grouped Cart Items */}
        <div className="lg:col-span-8 space-y-8">
          {/* Free Shipping Progress */}
          <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A3728]">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#7C8B6F]" />
                {subtotal >= freeShippingThreshold ? (
                  <span className="text-[#7C8B6F]">
                    Unlocked: You qualify for FREE Insured Pan-India Shipping!
                  </span>
                ) : (
                  <span>
                    Add {formatPrice(freeShippingThreshold - subtotal)} more for Free Shipping
                  </span>
                )}
              </span>
              <span>{progressToFreeShipping}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#E3D8C6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#B9613F] transition-all duration-500"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Grouped By Store */}
          {storeKeys.map((storeId) => {
            const group = itemsByStore[storeId];
            const storeSubtotal = group.items.reduce(
              (acc, item) => acc + item.product.price * item.quantity,
              0
            );

            return (
              <div
                key={storeId}
                className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] overflow-hidden"
              >
                {/* Store Header */}
                <div className="bg-[#ECE3D2]/60 px-5 py-3 border-b border-[#E3D8C6] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-[#B9613F]" />
                    <span className="font-serif text-sm font-semibold text-[#4A3728]">
                      {group.storeName}
                    </span>
                  </div>
                  <span className="text-xs text-[#7A6A5A]">
                    Subtotal: <strong className="text-[#4A3728]">{formatPrice(storeSubtotal)}</strong>
                  </span>
                </div>

                {/* Items in this Store */}
                <div className="divide-y divide-[#E3D8C6]">
                  {group.items.map(({ product, quantity, customisationNote }) => (
                    <div key={product.id} className="p-5 flex gap-4 sm:gap-6 items-start">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-craft-sm object-cover border border-[#E3D8C6] shrink-0 bg-[#ECE3D2]"
                      />

                      <div className="flex-1 space-y-1">
                        <Link
                          href={`/product/${product.slug}`}
                          className="font-serif text-base font-semibold text-[#4A3728] hover:text-[#B9613F] transition-colors line-clamp-1"
                        >
                          {product.title}
                        </Link>
                        <p className="text-xs text-[#7A6A5A] italic">
                          {product.craftTechnique} • {product.originRegion}
                        </p>
                        {customisationNote && (
                          <p className="text-[11px] text-[#B9613F] bg-[#B9613F]/10 p-1.5 rounded-craft-sm mt-1">
                            Note: {customisationNote}
                          </p>
                        )}

                        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                          {/* Quantity control */}
                          <div className="flex items-center border border-[#E3D8C6] rounded-craft-sm bg-white">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="p-1.5 text-[#4A3728] hover:bg-[#F6F0E6] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-bold text-[#4A3728]">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="p-1.5 text-[#4A3728] hover:bg-[#F6F0E6] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Price & Remove */}
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-bold text-[#4A3728]">
                              {formatPrice(product.price * quantity)}
                            </span>
                            <button
                              onClick={() => removeFromCart(product.id)}
                              className="text-[#7A6A5A] hover:text-[#B9613F] transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT: Order Summary with Easy Split Transparency */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-6 space-y-6 sticky top-28">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-3">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-[#7A6A5A]">
                <span>Artisan Goods Subtotal</span>
                <span className="font-semibold text-[#4A3728]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#7A6A5A]">
                <span>Insured Pan-India Shipping</span>
                <span className="font-semibold text-[#4A3728]">
                  {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#7A6A5A]">
                <span>Applicable GST (Taxes)</span>
                <span className="font-semibold text-[#4A3728]">Included</span>
              </div>

              <div className="border-t border-[#E3D8C6] pt-3 flex justify-between text-base font-bold text-[#4A3728]">
                <span>Total Amount</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Easy Split Transparency Notice */}
            <div className="p-3.5 rounded-craft bg-[#ECE3D2]/50 border border-[#E3D8C6] space-y-1.5 text-[11px] text-[#4A3728]">
              <div className="flex items-center gap-1.5 font-semibold text-[#B9613F]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cashfree Easy Split Transparency</span>
              </div>
              <p className="text-[#7A6A5A] leading-relaxed">
                ₹{Math.round(subtotal * 0.9)} (90%) of your order goes straight to the master
                artisans&apos; bank accounts. ₹{Math.round(subtotal * 0.1)} (10%) covers platform hosting
                and logistics.
              </p>
            </div>

            <Link
              href="/checkout"
              className="w-full py-3.5 px-4 bg-[#B9613F] text-white rounded-craft text-sm font-semibold hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-craft"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#7A6A5A]">
              <ShieldCheck className="w-4 h-4 text-[#7C8B6F]" />
              <span>Safe 256-bit Encrypted Cashfree Gateway</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
