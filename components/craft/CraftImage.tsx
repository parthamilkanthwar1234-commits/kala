"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

interface CraftImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  fallbackCraft?: string;
  priority?: boolean;
}

export function CraftImage({
  src,
  alt,
  className = "",
  fallbackText,
  fallbackCraft = "Authentic Handcrafted",
  priority = false,
}: CraftImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#ECE3D2] ${className}`}>
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
          {!isLoaded && (
            <div className="absolute inset-0 bg-[#ECE3D2] animate-pulse flex items-center justify-center">
              <span className="text-[10px] uppercase font-serif tracking-widest text-[#7A6A5A]/50">
                हस्तकला
              </span>
            </div>
          )}
        </>
      ) : (
        /* Bespoke Artisanal Pattern Fallback */
        <div className="w-full h-full bg-[#FAF5EE] border border-[#E3D8C6] flex flex-col items-center justify-center p-4 text-center select-none relative">
          {/* Subtle block-print jaal background */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(#B9613F 1px, transparent 1px), radial-gradient(#4A3728 1px, #FAF5EE 1px)`,
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 10px 10px",
            }}
          />

          <div className="relative z-10 space-y-1.5">
            <div className="w-10 h-10 rounded-full border border-[#B9613F]/40 bg-[#B9613F]/10 flex items-center justify-center mx-auto text-[#B9613F]">
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="font-serif text-xs font-semibold text-[#4A3728] leading-tight line-clamp-2">
              {fallbackText || alt}
            </p>
            <span className="inline-block text-[9px] uppercase tracking-widest text-[#B9613F] font-bold">
              {fallbackCraft}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
