"use client";

import React, { useState } from "react";
import { Star, X, Upload, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { Review } from "@/lib/db/types";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  productTitle: string;
  productImage: string;
  storeId: string;
  storeName: string;
  onReviewSubmitted?: (review: Review) => void;
}

export default function ReviewModal({
  isOpen,
  onClose,
  productId,
  productTitle,
  productImage,
  storeId,
  storeName,
  onReviewSubmitted,
}: ReviewModalProps) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !comment.trim()) {
      setError("Please provide a title and detailed review.");
      return;
    }
    if (comment.trim().length < 15) {
      setError("Please write at least 15 characters describing your handcrafted piece.");
      return;
    }

    const newReview: Review = {
      id: "rev-" + Date.now(),
      productId,
      storeId,
      customerName: customerName.trim() || "Patron of Indian Craft",
      customerCity: customerCity.trim() || "India",
      rating,
      title: title.trim(),
      comment: comment.trim(),
      isVerifiedPurchase: true,
      createdAt: new Date().toISOString(),
      images: imageUrl ? [imageUrl] : undefined,
    };

    try {
      const existingReviews: Review[] = JSON.parse(
        localStorage.getItem("hastkala_reviews") || "[]"
      );
      existingReviews.unshift(newReview);
      localStorage.setItem("hastkala_reviews", JSON.stringify(existingReviews));
    } catch (err) {
      console.error(err);
    }

    setSubmitted(true);
    if (onReviewSubmitted) {
      onReviewSubmitted(newReview);
    }

    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-craft-modal relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#7A6A5A] hover:text-[#4A3728] p-1 rounded-full"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-3">
            <div className="w-14 h-14 bg-[#7C8B6F]/20 text-[#7C8B6F] rounded-full flex items-center justify-center mx-auto border border-[#7C8B6F]/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl text-[#4A3728]">Thank You, Patron!</h3>
            <p className="text-xs text-[#7A6A5A] max-w-sm mx-auto leading-relaxed">
              Your verified review and craft appreciation have been added to the master artisan archive.
            </p>
          </div>
        ) : (
          <>
            <div className="border-b border-[#E3D8C6] pb-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7C8B6F] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Artisan Purchase</span>
              </div>
              <h2 className="font-serif text-2xl text-[#4A3728] mt-1">Review Handcrafted Artifact</h2>
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-[#E3D8C6]/60">
                <img
                  src={productImage}
                  alt={productTitle}
                  className="w-12 h-12 rounded-craft-sm object-cover border border-[#E3D8C6] bg-[#ECE3D2]"
                />
                <div className="min-w-0">
                  <p className="font-serif text-sm font-semibold text-[#4A3728] truncate">
                    {productTitle}
                  </p>
                  <p className="text-[11px] text-[#7A6A5A]">Atelier: {storeName}</p>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-craft text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Star Rating Selection */}
              <div className="space-y-1.5">
                <label className="font-semibold text-[#4A3728] block">Overall Craftsmanship</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 text-[#E3D8C6] hover:scale-110 transition-transform"
                      aria-label={`${star} Stars`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          (hoverRating || rating) >= star
                            ? "text-[#B9613F] fill-[#B9613F]"
                            : "text-[#E3D8C6]"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs text-[#7A6A5A] ml-2 font-medium">
                    {rating === 5 && "5 / 5 — Masterwork"}
                    {rating === 4 && "4 / 5 — High Quality"}
                    {rating === 3 && "3 / 5 — Acceptable"}
                    {rating === 2 && "2 / 5 — Disappointed"}
                    {rating === 1 && "1 / 5 — Flawed Craft"}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div className="space-y-1">
                <label className="font-semibold text-[#4A3728] block">Review Headline</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Breathtaking indigo dye and soft drape"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  required
                />
              </div>

              {/* Detailed Comment */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="font-semibold text-[#4A3728] block">Your Detailed Impression</label>
                  <span className="text-[10px] text-[#7A6A5A]">Min 15 chars</span>
                </div>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share details on the natural feel, material texture, organic scent, weight, and artisan packaging..."
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F] resize-none"
                  required
                />
              </div>

              {/* Patron Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-[#4A3728] block">Your Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Radhika Sharma"
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-[#4A3728] block">City / State</label>
                  <input
                    type="text"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    placeholder="e.g. Pune, Maharashtra"
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>
              </div>

              {/* Optional Photo URL / Simulation */}
              <div className="space-y-1">
                <label className="font-semibold text-[#4A3728] block flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-[#7C8B6F]" />
                  <span>Artifact Photo / Unboxing URL (Optional)</span>
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... (Photo of the piece in your home)"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E3D8C6]">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-[#E3D8C6] rounded-craft font-semibold text-[#4A3728] hover:bg-[#F6F0E6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] transition-colors"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
