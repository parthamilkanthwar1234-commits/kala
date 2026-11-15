"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  MessageSquare,
  RotateCcw,
  Banknote,
  Store,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { SITE_NAME } from "@/config/site";

export function SellerNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
    { label: "Products CRUD", href: "/seller/products", icon: Package },
    { label: "Orders & Dispatch", href: "/seller/orders", icon: ShoppingBag },
    { label: "Customisations", href: "/seller/customisations", icon: MessageSquare },
    { label: "Returns & Disputes", href: "/seller/returns", icon: RotateCcw },
    { label: "Cashfree Payouts", href: "/seller/payouts", icon: Banknote },
  ];

  return (
    <aside className="w-full lg:w-64 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 space-y-6 shrink-0 h-fit">
      {/* Seller Header */}
      <div className="space-y-1.5 border-b border-[#E3D8C6] pb-4">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7C8B6F]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Cashfree Verified Vendor</span>
        </div>
        <h2 className="font-serif text-lg font-semibold text-[#4A3728]">
          Ajrakhpur Heritage
        </h2>
        <p className="text-[11px] text-[#7A6A5A]">
          Atelier ID: <span className="font-mono text-[#4A3728]">CF_VENDOR_AJRAKH_01</span>
        </p>
      </div>

      {/* Nav Links */}
      <nav className="space-y-1 text-xs font-semibold">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-craft transition-all ${
                isActive
                  ? "bg-[#B9613F] text-white shadow-sm"
                  : "text-[#4A3728] hover:bg-[#F6F0E6] hover:text-[#B9613F]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Quick External Links */}
      <div className="border-t border-[#E3D8C6] pt-4 space-y-2 text-xs">
        <Link
          href="/artisan/ajrakhpur-heritage"
          target="_blank"
          className="flex items-center justify-between text-[#7A6A5A] hover:text-[#B9613F] p-1.5 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Store className="w-3.5 h-3.5 text-[#B9613F]" />
            <span>View Public Storefront</span>
          </span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/"
          className="block text-[#7A6A5A] hover:text-[#4A3728] p-1.5 text-[11px]"
        >
          ← Return to Marketplace
        </Link>
      </div>
    </aside>
  );
}

export default SellerNav;
