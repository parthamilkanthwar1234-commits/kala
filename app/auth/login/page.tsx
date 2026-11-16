"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Phone, ArrowRight, UserCheck, Store, ShieldCheck } from "lucide-react";
import { SITE_NAME } from "@/config/site";

export const DEMO_CREDENTIALS = {
  customer: {
    email: "patron@hastkala.in",
    password: "Patron@123",
    phone: "9820112345",
    otp: "123456",
    name: "Radhika Kulkarni",
    role: "customer",
    redirectTo: "/account",
  },
  seller: {
    email: "artisan@hastkala.in",
    password: "Artisan@123",
    phone: "9876543210",
    otp: "123456",
    name: "Ismail Mohammad Khatri",
    role: "seller",
    storeName: "Ajrakhpur Heritage Atelier",
    redirectTo: "/seller/dashboard",
  },
  admin: {
    email: "admin@hastkala.in",
    password: "Admin@123",
    phone: "9999999999",
    otp: "123456",
    name: "Hastkala Administrator",
    role: "admin",
    redirectTo: "/seller/dashboard",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const [authMethod, setAuthMethod] = useState<"password" | "otp">("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [mockHint, setMockHint] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fillCredentials = (type: "customer" | "seller") => {
    setError("");
    const cred = DEMO_CREDENTIALS[type];
    if (authMethod === "password") {
      setIdentifier(cred.email);
      setPassword(cred.password);
    } else {
      setIdentifier(cred.phone);
      setOtp("");
      setOtpSent(false);
    }
  };

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setError("Please fill in both fields.");
      return;
    }

    const lowerId = identifier.trim().toLowerCase();
    const isSeller =
      lowerId === DEMO_CREDENTIALS.seller.email.toLowerCase() ||
      lowerId.includes("artisan") ||
      lowerId.includes("seller");
    const isAdmin = lowerId === DEMO_CREDENTIALS.admin.email.toLowerCase();

    if (isSeller) {
      localStorage.setItem(
        "hastkala_user",
        JSON.stringify({
          email: identifier,
          name: DEMO_CREDENTIALS.seller.name,
          role: "seller",
          storeName: DEMO_CREDENTIALS.seller.storeName,
          storeSlug: "ajrakhpur-heritage",
        })
      );
      router.push("/seller/dashboard");
    } else if (isAdmin) {
      localStorage.setItem(
        "hastkala_user",
        JSON.stringify({
          email: identifier,
          name: DEMO_CREDENTIALS.admin.name,
          role: "admin",
        })
      );
      router.push("/seller/dashboard");
    } else {
      localStorage.setItem(
        "hastkala_user",
        JSON.stringify({
          email: identifier,
          name:
            lowerId === DEMO_CREDENTIALS.customer.email.toLowerCase()
              ? DEMO_CREDENTIALS.customer.name
              : identifier.split("@")[0] || "Patron",
          role: "customer",
        })
      );
      router.push("/account");
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send", phone: identifier }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Failed to send OTP.");
      } else {
        setOtpSent(true);
        if (data.otp) setMockHint(`(Universal Test OTP: ${data.otp} or 123456)`);
      }
    } catch (e: any) {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", phone: identifier, otp }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Invalid OTP code.");
      } else {
        const isSellerPhone = identifier.includes("9876543210") || identifier.endsWith("210");
        if (isSellerPhone) {
          localStorage.setItem(
            "hastkala_user",
            JSON.stringify({
              phone: identifier,
              name: DEMO_CREDENTIALS.seller.name,
              role: "seller",
              storeName: DEMO_CREDENTIALS.seller.storeName,
              storeSlug: "ajrakhpur-heritage",
            })
          );
          router.push("/seller/dashboard");
        } else {
          localStorage.setItem(
            "hastkala_user",
            JSON.stringify({
              phone: identifier,
              name: DEMO_CREDENTIALS.customer.name,
              role: "customer",
            })
          );
          router.push("/account");
        }
      }
    } catch (e: any) {
      setError("Network error during verification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      <div className="text-center space-y-1.5">
        <Link href="/" className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3728]">
          {SITE_NAME}
        </Link>
        <p className="text-xs text-[#7A6A5A]">Sign in to your Patron or Master Artisan portal</p>
      </div>

      {/* QUICK PRE-CONFIGURED DEMO CREDENTIALS BOX */}
      <div className="bg-[#ECE3D2]/60 border border-[#E3D8C6] rounded-craft p-4 space-y-3 text-xs">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#B9613F] uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Official Test Accounts & Credentials</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => fillCredentials("customer")}
            className="p-2.5 bg-white border border-[#E3D8C6] hover:border-[#B9613F] rounded-craft text-left space-y-1 transition-all group shadow-sm"
          >
            <div className="flex items-center gap-1.5 font-semibold text-[#4A3728] group-hover:text-[#B9613F]">
              <UserCheck className="w-3.5 h-3.5 text-[#7C8B6F]" />
              <span>Patron (Buyer)</span>
            </div>
            <p className="text-[10px] text-[#7A6A5A] font-mono leading-tight">
              patron@hastkala.in<br />
              <span className="text-[#4A3728]">Pass: Patron@123</span>
            </p>
          </button>

          <button
            type="button"
            onClick={() => fillCredentials("seller")}
            className="p-2.5 bg-white border border-[#E3D8C6] hover:border-[#B9613F] rounded-craft text-left space-y-1 transition-all group shadow-sm"
          >
            <div className="flex items-center gap-1.5 font-semibold text-[#4A3728] group-hover:text-[#B9613F]">
              <Store className="w-3.5 h-3.5 text-[#B9613F]" />
              <span>Artisan (Seller)</span>
            </div>
            <p className="text-[10px] text-[#7A6A5A] font-mono leading-tight">
              artisan@hastkala.in<br />
              <span className="text-[#4A3728]">Pass: Artisan@123</span>
            </p>
          </button>
        </div>
      </div>

      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 sm:p-8 space-y-5 shadow-craft">
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-craft">
            {error}
          </div>
        )}

        {/* Tab switch: Password vs Phone OTP */}
        <div className="flex bg-[#ECE3D2] p-1 rounded-craft text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setAuthMethod("password");
              setError("");
            }}
            className={`flex-1 py-1.5 rounded-craft-sm transition-all ${
              authMethod === "password"
                ? "bg-[#FBF8F2] text-[#4A3728] shadow-sm"
                : "text-[#7A6A5A]"
            }`}
          >
            Email & Password
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMethod("otp");
              setError("");
            }}
            className={`flex-1 py-1.5 rounded-craft-sm transition-all ${
              authMethod === "otp"
                ? "bg-[#FBF8F2] text-[#4A3728] shadow-sm"
                : "text-[#7A6A5A]"
            }`}
          >
            Mobile OTP Login
          </button>
        </div>

        {authMethod === "password" ? (
          <form onSubmit={handlePasswordLogin} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold block mb-1 text-[#4A3728]">Email Address</label>
              <div className="relative">
                <input
                  required
                  type="email"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="patron@hastkala.in or artisan@hastkala.in"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <Mail className="w-4 h-4 text-[#7A6A5A] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-semibold text-[#4A3728]">Password</label>
                <span className="text-[11px] text-[#7A6A5A]">
                  Default: <code className="text-[#B9613F]">Patron@123</code> / <code className="text-[#B9613F]">Artisan@123</code>
                </span>
              </div>
              <div className="relative">
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <Lock className="w-4 h-4 text-[#7A6A5A] absolute left-3 top-3" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-craft"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <div>
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-semibold text-[#4A3728]">Mobile Number</label>
                    <span className="text-[11px] text-[#7A6A5A]">
                      Test: 9820112345 (Buyer) / 9876543210 (Seller)
                    </span>
                  </div>
                  <div className="flex">
                    <span className="p-2.5 bg-[#ECE3D2] border border-r-0 border-[#E3D8C6] rounded-l-craft text-[#7A6A5A] font-semibold">
                      +91
                    </span>
                    <input
                      required
                      type="tel"
                      maxLength={10}
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="9820112345"
                      className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-r-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-craft"
                >
                  {loading ? <span>Sending OTP...</span> : <span>Send Login OTP</span>}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
                <div className="p-3 bg-[#ECE3D2]/60 rounded-craft text-center space-y-1">
                  <p className="font-semibold text-[#4A3728]">Enter 6-Digit OTP</p>
                  <p className="text-[#7A6A5A]">Sent to +91 {identifier}</p>
                  <p className="text-[11px] font-mono text-[#B9613F]">
                    {mockHint || "(Universal Test OTP: 123456)"}
                  </p>
                </div>

                <input
                  required
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit code (e.g. 123456)"
                  className="w-full text-center tracking-widest text-lg font-mono py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-craft"
                >
                  {loading ? <span>Verifying...</span> : <span>Confirm & Sign In</span>}
                </button>
              </form>
            )}
          </div>
        )}

        <div className="pt-2 text-center text-xs text-[#7A6A5A] border-t border-[#E3D8C6]">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="text-[#B9613F] font-semibold hover:underline">
            Register as Patron
          </Link>
          {" • "}
          <Link href="/seller/onboard" className="text-[#B9613F] font-semibold hover:underline">
            Onboard as Artisan
          </Link>
        </div>
      </div>
    </div>
  );
}
