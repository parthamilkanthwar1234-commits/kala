"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Store,
  ChevronDown,
  Sparkles,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { SITE_NAME, SITE_CONFIG } from "@/config/site";
import { useCart } from "@/lib/store/cart-store";
import { MOCK_PRODUCTS } from "@/lib/db/mock-data";
import { formatPrice } from "@/lib/utils";

export function Navbar() {
  const router = useRouter();
  const { itemCount, wishlistIds } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter search preview results
  const searchResults = searchQuery.trim()
    ? MOCK_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.craftTechnique.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.originRegion.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FBF8F2]/95 backdrop-blur-md border-b border-[#E3D8C6] transition-all">
      {/* Top Banner */}
      <div className="bg-[#4A3728] text-[#F6F0E6] text-xs py-1.5 px-4 text-center font-sans tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#B9613F]" />
        <span>
          Free insured shipping across India on orders above ₹2,500 • 100% Verified Authentic GI & Handcrafted
        </span>
        <span className="hidden md:inline">• 90% direct payout to rural artisans</span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-craft text-[#4A3728] hover:bg-[#F6F0E6]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex flex-col items-start select-none group">
            <span className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#4A3728] group-hover:text-[#B9613F] transition-colors leading-none">
              {SITE_NAME}
            </span>
            <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#7A6A5A] mt-1">
              हस्तकला • Indian Handcrafted Heritage
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-[#4A3728]">
            <Link
              href="/"
              className="hover:text-[#B9613F] transition-colors py-1 border-b-2 border-transparent hover:border-[#B9613F]"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="hover:text-[#B9613F] transition-colors py-1 border-b-2 border-transparent hover:border-[#B9613F]"
            >
              Shop All
            </Link>
            <Link
              href="/artisans"
              className="hover:text-[#B9613F] transition-colors py-1 border-b-2 border-transparent hover:border-[#B9613F]"
            >
              Artisans
            </Link>
            <Link
              href="/collections"
              className="hover:text-[#B9613F] transition-colors py-1 border-b-2 border-transparent hover:border-[#B9613F]"
            >
              Regional Crafts
            </Link>
            <Link
              href="/seller/onboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-craft-sm bg-[#7C8B6F]/15 text-[#4A3728] hover:bg-[#7C8B6F]/25 text-xs font-semibold transition-colors border border-[#7C8B6F]/30"
            >
              <Store className="w-3.5 h-3.5 text-[#7C8B6F]" />
              Sell with us
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                setTimeout(() => searchInputRef.current?.focus(), 100);
              }}
              className="p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
              aria-label="Search crafts"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Link */}
            <Link
              href="/shop"
              className="relative p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
              aria-label="Wishlist"
              title="Saved crafts"
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#B9613F] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              href="/cart"
              className="relative p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
              aria-label="Cart"
              title="View shopping bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#B9613F] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-fade-in">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Account Menu */}
            <div className="relative" ref={accountMenuRef}>
              <button
                onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                className="flex items-center gap-1 p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
                aria-label="User account"
              >
                <User className="w-5 h-5" />
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft shadow-craft-modal py-2 z-50 text-sm animate-slide-up">
                  <div className="px-4 py-2 border-b border-[#E3D8C6]">
                    <p className="font-semibold text-[#4A3728]">Welcome to {SITE_NAME}</p>
                    <p className="text-xs text-[#7A6A5A]">Artisan crafts from across India</p>
                  </div>

                  <div className="py-1">
                    <Link
                      href="/orders"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
                    >
                      My Orders & Tracking
                    </Link>
                    <Link
                      href="/auth/login"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
                    >
                      Customer Login / Sign Up
                    </Link>
                  </div>

                  <div className="border-t border-[#E3D8C6] my-1 pt-1">
                    <span className="px-4 py-1 text-[11px] font-semibold text-[#7A6A5A] uppercase tracking-wider block">
                      Artisan Portal
                    </span>
                    <Link
                      href="/seller/onboard"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-2 text-[#B9613F] hover:bg-[#F6F0E6] font-medium"
                    >
                      <span>Seller Onboarding Wizard</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Expandable Overlay */}
        {searchOpen && (
          <div className="py-3 border-t border-[#E3D8C6] animate-slide-up">
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by craft (Ajrakh, Madhubani, Dhokra, Blue Pottery), material, or region..."
                className="w-full pl-11 pr-24 py-2.5 bg-[#FFFFFF] border border-[#E3D8C6] rounded-craft text-[#4A3728] placeholder-[#7A6A5A]/70 text-sm focus:outline-none focus:border-[#B9613F]"
              />
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#7A6A5A]" />
              <button
                type="submit"
                className="absolute right-2 top-1.5 px-4 py-1.5 bg-[#B9613F] text-white rounded-craft-sm text-xs font-medium hover:bg-[#A35334] transition-colors"
              >
                Search
              </button>

              {/* Instant Search Results Preview */}
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft shadow-craft-modal p-2 z-50">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6A5A] px-3 py-1">
                    Matching Handcrafted Products
                  </p>
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2 hover:bg-[#F6F0E6] rounded-craft transition-colors"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-10 h-10 object-cover rounded-craft-sm border border-[#E3D8C6]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#4A3728] truncate">
                          {product.title}
                        </p>
                        <p className="text-[11px] text-[#7A6A5A] truncate">
                          {product.craftTechnique} • {product.originRegion}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#B9613F]">
                        {formatPrice(product.price)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FBF8F2] border-b border-[#E3D8C6] px-4 pt-3 pb-6 space-y-3 animate-slide-up">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#4A3728] border-b border-[#E3D8C6]/50"
          >
            Home
          </Link>
          <Link
            href="/shop"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#4A3728] border-b border-[#E3D8C6]/50"
          >
            Shop All Handcrafted
          </Link>
          <Link
            href="/artisans"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#4A3728] border-b border-[#E3D8C6]/50"
          >
            Master Artisans & Collectives
          </Link>
          <Link
            href="/collections"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#4A3728] border-b border-[#E3D8C6]/50"
          >
            Regional Craft Heritage
          </Link>
          <Link
            href="/orders"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#4A3728] border-b border-[#E3D8C6]/50"
          >
            My Orders & Tracking
          </Link>
          <div className="pt-2">
            <Link
              href="/seller/onboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-craft bg-[#B9613F] text-white font-medium text-sm hover:bg-[#A35334]"
            >
              <Store className="w-4 h-4" />
              Artisan Onboarding Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
