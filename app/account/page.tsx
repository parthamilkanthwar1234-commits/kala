"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Package,
  Heart,
  RotateCcw,
  MapPin,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Sparkles,
  Phone,
  Mail,
  Edit2,
  CheckCircle2,
} from "lucide-react";
import { SITE_NAME } from "@/config/site";

export default function AccountPage() {
  const [user, setUser] = useState({
    name: "Radhika Kulkarni",
    email: "radhika.k@example.com",
    phone: "+91 98201 12345",
    isPhoneVerified: true,
    joinedDate: "October 2026",
    address: {
      fullName: "Radhika Kulkarni",
      phone: "+91 98201 12345",
      addressLine1: "Flat 402, Samruddhi Residency",
      addressLine2: "Prabhat Road, Lane 6",
      city: "Pune",
      state: "Maharashtra",
      postalCode: "411004",
      country: "India",
    },
  });

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressForm, setAddressForm] = useState(user.address);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ ...user, address: addressForm });
    setIsEditingAddress(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3D8C6] pb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7C8B6F]">
            Patron Profile
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Namaste, {user.name.split(" ")[0]}
          </h1>
          <p className="text-xs text-[#7A6A5A] mt-1">
            Member of {SITE_NAME} Craft Collector Guild since {user.joinedDate}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/seller/dashboard"
            className="px-4 py-2 bg-white border border-[#E3D8C6] text-xs font-semibold text-[#4A3728] hover:border-[#B9613F] rounded-craft transition-colors"
          >
            Artisan Seller Portal
          </Link>
          <Link
            href="/auth/login"
            className="px-4 py-2 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-craft flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </Link>
        </div>
      </div>

      {savedNotice && (
        <div className="p-3 bg-[#7C8B6F]/20 border border-[#7C8B6F] text-[#4A3728] rounded-craft text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#7C8B6F]" />
          <span>Delivery address successfully updated!</span>
        </div>
      )}

      {/* 3 Quick Navigation Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/orders"
          className="p-5 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft hover:border-[#B9613F] transition-all group shadow-craft"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-full bg-[#B9613F]/15 flex items-center justify-center text-[#B9613F]">
              <Package className="w-5 h-5" />
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A6A5A] group-hover:text-[#B9613F] group-hover:translate-x-1 transition-all" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-[#4A3728] mt-3">My Orders</h3>
          <p className="text-xs text-[#7A6A5A] mt-0.5">Track dispatches, invoices & timeline</p>
        </Link>

        <Link
          href="/returns"
          className="p-5 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft hover:border-[#B9613F] transition-all group shadow-craft"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-full bg-[#7C8B6F]/15 flex items-center justify-center text-[#7C8B6F]">
              <RotateCcw className="w-5 h-5" />
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A6A5A] group-hover:text-[#7C8B6F] group-hover:translate-x-1 transition-all" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-[#4A3728]">Returns & Refunds</h3>
          <p className="text-xs text-[#7A6A5A] mt-0.5">Cashfree refund status & damage claims</p>
        </Link>

        <Link
          href="/wishlist"
          className="p-5 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft hover:border-[#B9613F] transition-all group shadow-craft"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-700">
              <Heart className="w-5 h-5" />
            </div>
            <ChevronRight className="w-4 h-4 text-[#7A6A5A] group-hover:text-rose-700 group-hover:translate-x-1 transition-all" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-[#4A3728]">Saved Wishlist</h3>
          <p className="text-xs text-[#7A6A5A] mt-0.5">Artisanal pieces reserved for later</p>
        </Link>
      </div>

      {/* Account Info & Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Details */}
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-4 shadow-craft">
          <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728] flex items-center gap-2">
              <User className="w-4 h-4 text-[#B9613F]" />
              <span>Patron Details</span>
            </h2>
            <span className="text-[10px] font-semibold text-[#7C8B6F] bg-[#7C8B6F]/20 px-2 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified Patron</span>
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[#7A6A5A]">Full Name</span>
              <p className="font-semibold text-[#4A3728] text-sm">{user.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#7A6A5A]" />
              <span className="text-[#4A3728]">{user.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#7A6A5A]" />
              <span className="text-[#4A3728]">{user.phone}</span>
              <span className="text-[10px] text-[#7C8B6F] font-semibold bg-[#7C8B6F]/15 px-1.5 py-0.5 rounded">
                OTP Verified
              </span>
            </div>
          </div>
        </div>

        {/* Primary Delivery Address */}
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 space-y-4 shadow-craft">
          <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#7C8B6F]" />
              <span>Default Shipping Address</span>
            </h2>
            {!isEditingAddress && (
              <button
                onClick={() => setIsEditingAddress(true)}
                className="text-xs font-semibold text-[#B9613F] hover:underline flex items-center gap-1"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit</span>
              </button>
            )}
          </div>

          {isEditingAddress ? (
            <form onSubmit={handleSaveAddress} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block text-[#4A3728]">Full Name</label>
                <input
                  type="text"
                  value={addressForm.fullName}
                  onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                  className="w-full p-2 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                  required
                />
              </div>
              <div>
                <label className="font-semibold block text-[#4A3728]">Address Line</label>
                <input
                  type="text"
                  value={addressForm.addressLine1}
                  onChange={(e) => setAddressForm({ ...addressForm, addressLine1: e.target.value })}
                  className="w-full p-2 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold block text-[#4A3728]">City</label>
                  <input
                    type="text"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    className="w-full p-2 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                    required
                  />
                </div>
                <div>
                  <label className="font-semibold block text-[#4A3728]">PIN Code</label>
                  <input
                    type="text"
                    value={addressForm.postalCode}
                    onChange={(e) =>
                      setAddressForm({ ...addressForm, postalCode: e.target.value })
                    }
                    className="w-full p-2 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728]"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingAddress(false)}
                  className="px-3 py-1.5 border border-[#E3D8C6] rounded-craft text-[#7A6A5A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#B9613F] text-white rounded-craft font-semibold"
                >
                  Save Address
                </button>
              </div>
            </form>
          ) : (
            <div className="text-xs text-[#7A6A5A] space-y-1">
              <p className="font-semibold text-[#4A3728]">{user.address.fullName}</p>
              <p>{user.address.phone}</p>
              <p>{user.address.addressLine1}</p>
              <p>{user.address.addressLine2}</p>
              <p>
                {user.address.city}, {user.address.state} - {user.address.postalCode}
              </p>
              <p className="text-[11px] text-[#7C8B6F] pt-2">
                Pan-India Insured Speed Post & Blue Dart dispatch verified
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
