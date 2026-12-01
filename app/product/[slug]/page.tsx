"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  Heart,
  ShoppingBag,
  Check,
  ShieldCheck,
  MapPin,
  Clock,
  Sparkles,
  ChevronRight,
  MessageSquare,
  Award,
  Truck,
  RotateCcw,
  Star,
  X,
} from "lucide-react";
import { getProductBySlug, getProductsByStore, MOCK_REVIEWS } from "@/lib/db/mock-data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/store/cart-store";
import { CraftImage } from "@/components/craft/CraftImage";
import { ProductCard } from "@/components/craft/ProductCard";
import ReviewModal from "@/components/craft/ReviewModal";
import { Review } from "@/lib/db/types";

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const clientParams = useParams();
  const slug = params?.slug || (clientParams?.slug as string);
  const product = getProductBySlug(slug);

  const { addToCart, isInWishlist, toggleWishlist } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [customiseModalOpen, setCustomiseModalOpen] = useState(false);
  const [customiseDetails, setCustomiseDetails] = useState("");
  const [customiseSubmitted, setCustomiseSubmitted] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewsList, setReviewsList] = useState<Review[]>(MOCK_REVIEWS);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("hastkala_reviews");
      if (stored) {
        const parsed: Review[] = JSON.parse(stored);
        setReviewsList([...parsed, ...MOCK_REVIEWS]);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  if (!product) {
    notFound();
  }

  const inWishlist = isInWishlist(product.id);
  const relatedProducts = getProductsByStore(product.storeId)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const handleCustomiseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomiseSubmitted(true);
    setTimeout(() => {
      setCustomiseSubmitted(false);
      setCustomiseModalOpen(false);
      setCustomiseDetails("");
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-[#7A6A5A]">
        <Link href="/" className="hover:text-[#B9613F]">
          Home
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/shop" className="hover:text-[#B9613F]">
          Shop
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link
          href={`/shop?category=${product.category?.slug}`}
          className="hover:text-[#B9613F]"
        >
          {product.category?.name}
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#4A3728] font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Grid: Gallery + Purchasing Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* LEFT: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-square rounded-craft overflow-hidden border border-[#E3D8C6] bg-[#ECE3D2] shadow-craft">
            <CraftImage
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.title}
              fallbackText={product.title}
              fallbackCraft={product.craftTechnique}
              className="w-full h-full"
              priority
            />
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`absolute top-4 right-4 p-2.5 rounded-full transition-all z-10 ${
                inWishlist
                  ? "bg-[#B9613F] text-white"
                  : "bg-white/80 hover:bg-white text-[#4A3728] backdrop-blur-sm shadow-sm"
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${inWishlist ? "fill-white" : ""}`} />
            </button>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-craft-sm overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIndex === idx
                      ? "border-[#B9613F] opacity-100"
                      : "border-[#E3D8C6] opacity-70 hover:opacity-100"
                  }`}
                >
                  <CraftImage src={img} alt="" className="w-full h-full" />
                </button>
              ))}
            </div>
          )}

          {/* Authenticity Guarantee Box */}
          <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] grid grid-cols-3 gap-3 text-center text-xs">
            <div className="space-y-1">
              <ShieldCheck className="w-4 h-4 mx-auto text-[#7C8B6F]" />
              <p className="font-semibold text-[#4A3728]">100% Genuine</p>
              <p className="text-[10px] text-[#7A6A5A]">GI Origin Certified</p>
            </div>
            <div className="space-y-1">
              <Truck className="w-4 h-4 mx-auto text-[#7C8B6F]" />
              <p className="font-semibold text-[#4A3728]">Insured Transit</p>
              <p className="text-[10px] text-[#7A6A5A]">Pan-India Delivery</p>
            </div>
            <div className="space-y-1">
              <RotateCcw className="w-4 h-4 mx-auto text-[#7C8B6F]" />
              <p className="font-semibold text-[#4A3728]">Easy Returns</p>
              <p className="text-[10px] text-[#7A6A5A]">Fair Artisan Policy</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Product Purchasing & Specifications */}
        <div className="lg:col-span-5 space-y-6">
          {/* Craft Origin & Lead Time */}
          <div className="flex items-center gap-2 text-xs text-[#7A6A5A]">
            <span className="px-2.5 py-0.5 rounded-full bg-[#7C8B6F]/15 text-[#4A3728] font-semibold border border-[#7C8B6F]/30">
              {product.craftTechnique}
            </span>
            <span className="flex items-center gap-1 text-[#B9613F]">
              <MapPin className="w-3.5 h-3.5" />
              {product.originRegion}
            </span>
          </div>

          {/* Title & Rating */}
          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728] leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 text-xs">
              <div className="flex text-[#B9613F]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#B9613F]" />
                ))}
              </div>
              <span className="font-semibold text-[#4A3728]">{product.rating}</span>
              <span className="text-[#7A6A5A]">({product.reviewCount} verified patron reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-[#4A3728]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-base text-[#7A6A5A] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-xs font-semibold text-[#7C8B6F]">
                  Save {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
                </span>
              )}
            </div>
            <p className="text-xs text-[#7A6A5A]">
              Includes all GST. 90% goes directly to the maker via Cashfree Easy Split.
            </p>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#E3D8C6] rounded-craft bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-[#4A3728] hover:bg-[#F6F0E6] text-sm font-semibold transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 text-sm font-bold text-[#4A3728]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-[#4A3728] hover:bg-[#F6F0E6] text-sm font-semibold transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={justAdded}
                className={`flex-1 py-3 px-6 rounded-craft font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  justAdded
                    ? "bg-[#7C8B6F] text-white"
                    : "bg-[#B9613F] text-white hover:bg-[#A35334] active:scale-[0.99] shadow-craft"
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Shopping Bag</span>
                  </>
                )}
              </button>
            </div>

            {/* Customisation Option */}
            {product.isCustomisable && (
              <button
                onClick={() => setCustomiseModalOpen(true)}
                className="w-full py-2.5 px-4 rounded-craft bg-transparent border border-[#B9613F] text-[#B9613F] hover:bg-[#B9613F]/10 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Request Bespoke Customisation</span>
              </button>
            )}
          </div>

          {/* Material & Craft Specifications */}
          <div className="border-t border-[#E3D8C6] pt-4 space-y-3 text-xs text-[#4A3728]">
            <h4 className="font-semibold uppercase tracking-wider text-[#7A6A5A]">Specifications</h4>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
              <div>
                <dt className="text-[#7A6A5A]">Material</dt>
                <dd className="font-medium">{product.material}</dd>
              </div>
              <div>
                <dt className="text-[#7A6A5A]">Dimensions</dt>
                <dd className="font-medium">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="text-[#7A6A5A]">Weight</dt>
                <dd className="font-medium">{product.weightGrams} grams</dd>
              </div>
              <div>
                <dt className="text-[#7A6A5A]">Crafting Lead Time</dt>
                <dd className="font-medium">{product.leadTimeDays} days before dispatch</dd>
              </div>
            </dl>
          </div>

          {/* Master Artisan Seller Card */}
          {product.store && (
            <div className="border-t border-[#E3D8C6] pt-6">
              <div className="p-4 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#B9613F]">
                  Handcrafted By
                </span>
                <div className="flex items-center gap-3">
                  <CraftImage
                    src={product.store.logoUrl}
                    alt={product.store.storeName}
                    className="w-12 h-12 rounded-full border border-[#E3D8C6] shrink-0"
                  />
                  <div>
                    <h4 className="font-serif text-base font-semibold text-[#4A3728]">
                      {product.store.storeName}
                    </h4>
                    <p className="text-xs text-[#7A6A5A]">
                      {product.store.city}, {product.store.state} · {product.store.craftTradition}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#7A6A5A] leading-relaxed line-clamp-3">
                  {product.store.brandStory}
                </p>
                <Link
                  href={`/artisan/${product.store.slug}`}
                  className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334] flex items-center gap-1 pt-1"
                >
                  <span>Visit Master Storefront</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. "MADE BY STORY" PROVENANCE & SPLIT PASSPORT */}
      <section className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
              Craft Provenance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728]">
              The &quot;Made By Story&quot;
            </h2>
            <div className="text-sm text-[#7A6A5A] leading-relaxed space-y-4">
              <p>{product.description}</p>
              <p>
                Created completely outside industrial factories using traditional tooling — whether
                hand-carved teak relief stamps, mineral vegetable vats, bamboo nib brushwork, or
                hand-rolled beeswax lost-wax molds — preserving a living lineage from{" "}
                <span className="font-medium text-[#4A3728]">{product.originRegion}</span>.
              </p>
              <div className="p-4 rounded-craft bg-[#F6F0E6] border-l-4 border-[#B9613F] text-xs text-[#4A3728] space-y-1">
                <p className="font-semibold">Patron Care Note</p>
                <p className="text-[#7A6A5A]">
                  Subtle variations in pigment density, handspun weave tension, or brass patina are
                  natural hallmarks of handmade craft, making this artifact one of a kind.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Transparent Settlement & Material Dossier */}
          <div className="lg:col-span-5 bg-[#F6F0E6] border border-[#E3D8C6] rounded-craft p-6 space-y-5">
            <div className="border-b border-[#E3D8C6] pb-3 flex items-center justify-between">
              <h3 className="font-serif text-xl text-[#4A3728]">Atelier Provenance Passport</h3>
              <Award className="w-4 h-4 text-[#B9613F]" />
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between gap-4 border-b border-[#E3D8C6]/60 pb-2">
                <span className="text-[#7A6A5A]">Craft Tradition</span>
                <span className="font-medium text-[#4A3728] text-right">{product.craftTechnique}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E3D8C6]/60 pb-2">
                <span className="text-[#7A6A5A]">Origin Cluster</span>
                <span className="font-medium text-[#4A3728] text-right">{product.originRegion}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E3D8C6]/60 pb-2">
                <span className="text-[#7A6A5A]">Raw Material</span>
                <span className="font-medium text-[#4A3728] text-right">{product.material}</span>
              </div>
            </div>

            <div className="p-4 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft-sm space-y-2 text-xs">
              <div className="flex items-center justify-between font-semibold text-[#4A3728]">
                <span>Transparent Value Breakdown</span>
                <span className="text-[#7C8B6F]">Cashfree Split</span>
              </div>
              <div className="flex justify-between text-[#7A6A5A]">
                <span>Direct Artisan Share (90%)</span>
                <span className="font-semibold text-[#4A3728]">
                  {formatPrice(Math.round(product.price * 0.9))}
                </span>
              </div>
              <div className="flex justify-between text-[#7A6A5A]">
                <span>Platform Curation & Escrow (10%)</span>
                <span>{formatPrice(Math.round(product.price * 0.1))}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PHOTO REVIEWS & PATRON FEEDBACK */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-[#E3D8C6] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7C8B6F]">
              Collector Impressions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#4A3728] mt-1">
              Patron Reviews
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-[#4A3728]">
              ★ {product.rating} / 5.0 · Verified Purchasers
            </span>
            <button
              onClick={() => setReviewModalOpen(true)}
              className="px-4 py-2 bg-[#FBF8F2] border border-[#B9613F] text-[#B9613F] hover:bg-[#B9613F] hover:text-white rounded-craft text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Star className="w-3.5 h-3.5" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Rating Breakdown Summary Column */}
          <div className="lg:col-span-4 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-4xl font-semibold text-[#4A3728]">
                {product.rating}
              </span>
              <div className="text-xs text-[#7A6A5A]">
                <div className="flex text-[#B9613F] mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#B9613F]" />
                  ))}
                </div>
                <span>Based on {product.reviewCount} verified orders</span>
              </div>
            </div>
            <p className="text-xs text-[#7A6A5A] leading-relaxed border-t border-[#E3D8C6] pt-3">
              Every review is tied to a completed delivery from{" "}
              <span className="font-medium text-[#4A3728]">
                {product.store?.storeName || "the studio"}
              </span>
              .
            </p>
          </div>

          {/* Review Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviewsList
              .filter((r) => !r.productId || r.productId === product.id || r.storeId === product.storeId)
              .slice(0, 6)
              .map((review) => (
                <div
                  key={review.id}
                  className="p-5 rounded-craft bg-[#FBF8F2] border border-[#E3D8C6] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#4A3728]">{review.customerName}</p>
                      <p className="text-[10px] text-[#7A6A5A]">{review.customerCity}</p>
                    </div>
                    <div className="flex text-[#B9613F]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#B9613F]" />
                      ))}
                    </div>
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-[#4A3728]">
                    &quot;{review.title}&quot;
                  </h4>
                  <p className="text-xs text-[#7A6A5A] leading-relaxed">{review.comment}</p>
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 pt-1">
                      {review.images.map((img, i) => (
                        <CraftImage
                          key={i}
                          src={img}
                          alt="Collector unboxing photo"
                          className="w-14 h-14 rounded-craft-sm border border-[#E3D8C6]"
                        />
                      ))}
                    </div>
                  )}
                  <div className="pt-2 flex items-center gap-1.5 text-[10px] text-[#7C8B6F] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Handcrafted Purchase</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 4. MORE FROM THIS ARTISAN */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-[#E3D8C6]">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#4A3728]">
              More from {product.store?.storeName}
            </h2>
            <Link
              href={`/artisan/${product.store?.slug}`}
              className="text-xs font-semibold text-[#B9613F] hover:text-[#A35334]"
            >
              View Full Storefront
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* CUSTOMISATION REQUEST MODAL */}
      {customiseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-lg w-full p-6 space-y-4 shadow-craft-modal">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B9613F]" />
                <h3 className="font-serif text-lg font-semibold text-[#4A3728]">
                  Request Bespoke Customisation
                </h3>
              </div>
              <button onClick={() => setCustomiseModalOpen(false)}>
                <X className="w-5 h-5 text-[#4A3728]" />
              </button>
            </div>

            {customiseSubmitted ? (
              <div className="text-center py-8 space-y-2">
                <div className="w-12 h-12 bg-[#7C8B6F]/20 text-[#7C8B6F] rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-[#4A3728]">
                  Enquiry Transmitted to Artisan!
                </h4>
                <p className="text-xs text-[#7A6A5A] max-w-sm mx-auto">
                  {product.store?.storeName} will review your specifications and reply via your
                  registered contact with custom pricing & delivery estimation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCustomiseSubmit} className="space-y-4">
                <p className="text-xs text-[#7A6A5A]">
                  Describe your desired sizing, custom colors, or bespoke motif requirements for &quot;
                  <span className="font-semibold text-[#4A3728]">{product.title}</span>&quot;.
                </p>
                <textarea
                  required
                  rows={4}
                  value={customiseDetails}
                  onChange={(e) => setCustomiseDetails(e.target.value)}
                  placeholder="e.g. Please customize saree length to 7 meters or paint with lotus motif instead of peacock..."
                  className="w-full p-3 bg-white border border-[#E3D8C6] rounded-craft text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setCustomiseModalOpen(false)}
                    className="px-4 py-2 border border-[#E3D8C6] rounded-craft text-xs text-[#4A3728] hover:bg-[#F6F0E6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334]"
                  >
                    Send to Maker
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* REVIEW SUBMISSION MODAL */}
      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        productId={product.id}
        productTitle={product.title}
        productImage={product.images[0]}
        storeId={product.storeId}
        storeName={product.store?.storeName || "Master Atelier"}
        onReviewSubmitted={(newRev) => {
          setReviewsList((prev) => [newRev, ...prev]);
        }}
      />
    </div>
  );
}
