"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Reset state when src changes and handle already-cached browser images
  useEffect(() => {
    setHasError(!src);
    if (imgRef.current && imgRef.current.complete) {
      if (imgRef.current.naturalWidth > 0) {
        setIsLoaded(true);
      } else if (src) {
        setHasError(true);
      }
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[#ECE3D2] ${className}`}>
      {!hasError && src ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoaded || src.startsWith("/") ? "opacity-100" : "opacity-90"
          }`}
        />
      ) : (
        /* Bespoke Artisanal Paper Pattern Fallback */
        <div className="w-full h-full bg-[#FAF5EE] border border-[#E3D8C6] flex flex-col items-center justify-center p-4 text-center select-none relative">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(#B9613F 1px, transparent 1px), radial-gradient(#4A3728 1px, #FAF5EE 1px)`,
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 10px 10px",
            }}
          />

          <div className="relative z-10 space-y-1.5">
            <div className="w-9 h-9 rounded-full border border-[#B9613F]/30 bg-[#B9613F]/10 flex items-center justify-center mx-auto text-[#B9613F]">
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
