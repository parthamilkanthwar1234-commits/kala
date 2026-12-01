"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Store,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { SITE_NAME } from "@/config/site";
import { useCart } from "@/lib/store/cart-store";
import { getAllProducts } from "@/lib/db/mock-data";
import { formatPrice } from "@/lib/utils";
import { CraftImage } from "@/components/craft/CraftImage";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { itemCount, wishlistIds } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const allProducts = getAllProducts();
  const searchResults = searchQuery.trim()
    ? allProducts
        .filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.craftTechnique.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.originRegion.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 4)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Discover", href: "/discover" },
    { label: "Artisans", href: "/artisans" },
    { label: "Collections", href: "/collections" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FBF8F2]/95 backdrop-blur-sm border-b border-[#E3D8C6]">
      {/* Top Heritage Bar */}
      <div className="bg-[#4A3728] text-[#E3D8C6] text-[11px] py-1.5 px-4 text-center font-sans tracking-wider">
        <span>
          Insured shipping across India above ₹2,500 · Certified GI Artisanal Heritage · 90% Direct Maker Payout
        </span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-craft text-[#4A3728] hover:bg-[#F6F0E6]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex flex-col items-start select-none group shrink-0">
            <span className="font-serif text-3xl font-normal tracking-tight text-[#4A3728] group-hover:text-[#B9613F] transition-colors leading-none">
              {SITE_NAME}
            </span>
            <span className="text-[9px] uppercase font-sans tracking-[0.26em] text-[#7A6A5A] mt-1">
              हस्तकला · Handcrafted India
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-[13px] font-medium text-[#4A3728]">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 border-b transition-colors ${
                    isActive
                      ? "text-[#B9613F] border-[#B9613F]"
                      : "border-transparent hover:text-[#B9613F]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/sell"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-craft-sm border text-xs font-medium transition-colors ${
                pathname === "/sell"
                  ? "bg-[#7C8B6F] text-white border-[#7C8B6F]"
                  : "bg-[#F6F0E6] text-[#4A3728] border-[#E3D8C6] hover:border-[#7C8B6F]"
              }`}
            >
              <Store className="w-3.5 h-3.5 text-[#7C8B6F]" />
              <span>Sell with us</span>
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setTimeout(() => searchInputRef.current?.focus(), 100);
              }}
              className="p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
              aria-label="Search crafts"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {/* Wishlist Link */}
            <Link
              href="/wishlist"
              className="relative p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
              aria-label="Saved wishlist"
              title="Saved wishlist"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#B9613F] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              href="/cart"
              className="relative p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
              aria-label="Shopping bag"
              title="View shopping bag"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#B9613F] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Account Menu */}
            <div className="relative" ref={accountMenuRef}>
              <button
                type="button"
                onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                className="flex items-center gap-1 p-2 text-[#4A3728] hover:text-[#B9613F] hover:bg-[#F6F0E6] rounded-craft transition-colors"
                aria-label="User account"
              >
                <User className="w-[18px] h-[18px]" />
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft shadow-craft-modal py-2 z-50 text-sm">
                  <div className="px-4 py-2 border-b border-[#E3D8C6]">
                    <p className="font-semibold text-[#4A3728]">{SITE_NAME} Patron & Atelier</p>
                    <p className="text-[11px] text-[#7A6A5A]">Manage orders & craft studios</p>
                  </div>

                  <div className="py-1 text-xs">
                    <Link
                      href="/account"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
                    >
                      Patron Profile & Addresses
                    </Link>
                    <Link
                      href="/orders"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
                    >
                      My Orders & Tracking
                    </Link>
                    <Link
                      href="/wishlist"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
                    >
                      Saved Wishlist
                    </Link>
                    <Link
                      href="/auth/login"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-2 text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
                    >
                      Sign In / Register
                    </Link>
                  </div>

                  <div className="border-t border-[#E3D8C6] my-1 pt-1 text-xs">
                    <span className="px-4 py-1 text-[10px] font-semibold text-[#7A6A5A] uppercase tracking-wider block">
                      Seller Atelier
                    </span>
                    <Link
                      href="/seller/dashboard"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-4 py-1.5 text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
                    >
                      Artisan Studio Dashboard
                    </Link>
                    <Link
                      href="/seller/onboard"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-1.5 text-[#B9613F] hover:bg-[#F6F0E6] font-medium"
                    >
                      <span>Seller Onboarding</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Expandable Overlay */}
        {searchOpen && (
          <div className="py-3 border-t border-[#E3D8C6]">
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crafts (Ajrakh, Madhubani, Dhokra, Blue Pottery), materials, or regions..."
                className="w-full pl-10 pr-24 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] placeholder-[#7A6A5A]/70 text-xs focus:outline-none focus:border-[#B9613F]"
              />
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#7A6A5A]" />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 px-4 py-1.5 bg-[#B9613F] text-white rounded-craft-sm text-xs font-medium hover:bg-[#A35334] transition-colors"
              >
                Search
              </button>

              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft shadow-craft-modal p-2 z-50">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7A6A5A] px-3 py-1">
                    Curated Matches
                  </p>
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2 hover:bg-[#F6F0E6] rounded-craft transition-colors"
                    >
                      <CraftImage
                        src={product.images[0]}
                        alt={product.title}
                        className="w-10 h-10 rounded-craft-sm border border-[#E3D8C6] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#4A3728] truncate">
                          {product.title}
                        </p>
                        <p className="text-[11px] text-[#7A6A5A] truncate">
                          {product.craftTechnique} · {product.originRegion}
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
        <div className="lg:hidden bg-[#FBF8F2] border-b border-[#E3D8C6] px-4 pt-3 pb-6 space-y-2">
          {[...navItems, { label: "My Orders & Tracking", href: "/orders" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4A3728] border-b border-[#E3D8C6]/50"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/seller/onboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-craft bg-[#B9613F] text-white font-medium text-xs hover:bg-[#A35334]"
            >
              <Store className="w-4 h-4" />
              <span>Sell with Hastkala</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
