"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Phone, ArrowRight } from "lucide-react";
import { SITE_NAME } from "@/config/site";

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

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setError("Please fill in both fields.");
      return;
    }
    localStorage.setItem(
      "hastkala_user",
      JSON.stringify({
        email: identifier,
        name: identifier.split("@")[0] || "Patron",
        role: "customer",
      })
    );
    router.push("/shop");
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
        if (data.otp) setMockHint(`(Local Dev Test OTP: ${data.otp} or 123456)`);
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
        localStorage.setItem(
          "hastkala_user",
          JSON.stringify({
            phone: identifier,
            name: "Patron",
            role: "customer",
          })
        );
        router.push("/shop");
      }
    } catch (e: any) {
      setError("Network error during verification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      <div className="text-center space-y-2">
        <Link href="/" className="font-serif text-3xl font-normal text-[#4A3728]">
          {SITE_NAME}
        </Link>
        <p className="text-xs text-[#7A6A5A]">Sign in to your Patron or Artisan account</p>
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
                  placeholder="patron@example.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <Mail className="w-4 h-4 text-[#7A6A5A] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-semibold text-[#4A3728]">Password</label>
                <a href="#" className="text-[11px] text-[#B9613F] hover:underline">
                  Forgot password?
                </a>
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
                  <label className="font-semibold block mb-1 text-[#4A3728]">Mobile Number</label>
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
                      placeholder="9876543210"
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
                  {mockHint && <p className="text-[11px] font-mono text-[#B9613F]">{mockHint}</p>}
                </div>

                <input
                  required
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit code"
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
        </div>
      </div>
    </div>
  );
}
