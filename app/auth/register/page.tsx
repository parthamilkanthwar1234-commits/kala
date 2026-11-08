"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Phone,
  Mail,
  Lock,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { SITE_NAME } from "@/config/site";

export default function RegisterPage() {
  const router = useRouter();

  // Step 1: Input details, Step 2: OTP verification
  const [step, setStep] = useState<"details" | "otp">("details");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: true,
  });

  const [otpCode, setOtpCode] = useState("");
  const [mockHint, setMockHint] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send", phone: formData.phone }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Failed to send OTP.");
      } else {
        if (data.otp) {
          setMockHint(`(Local Dev Test OTP: ${data.otp} or 123456)`);
        }
        setStep("otp");
      }
    } catch (err: any) {
      setError("Network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", phone: formData.phone, otp: otpCode }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || "Verification failed.");
      } else {
        // Save logged in user session
        localStorage.setItem(
          "hastkala_user",
          JSON.stringify({
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            role: "customer",
          })
        );
        router.push("/shop");
      }
    } catch (err: any) {
      setError("Network error during verification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <Link href="/" className="font-serif text-3xl font-normal text-[#4A3728]">
          {SITE_NAME}
        </Link>
        <p className="text-xs text-[#7A6A5A]">
          Create a Patron Account to collect authentic Indian crafts
        </p>
      </div>

      {/* Account Type Toggle */}
      <div className="flex bg-[#ECE3D2] p-1 rounded-craft text-xs font-semibold">
        <span className="flex-1 py-2 text-center bg-[#FBF8F2] text-[#4A3728] rounded-craft-sm shadow-sm">
          Patron / Customer
        </span>
        <Link
          href="/seller/onboard"
          className="flex-1 py-2 text-center text-[#7A6A5A] hover:text-[#4A3728] transition-colors"
        >
          Artisan / Seller Portal →
        </Link>
      </div>

      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 sm:p-8 space-y-5 shadow-craft">
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-craft">
            {error}
          </div>
        )}

        {step === "details" ? (
          <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold block mb-1 text-[#4A3728]">Full Name</label>
              <div className="relative">
                <input
                  required
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Meera Nair"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <User className="w-4 h-4 text-[#7A6A5A] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-1 text-[#4A3728]">Email Address</label>
              <div className="relative">
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="meera@example.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <Mail className="w-4 h-4 text-[#7A6A5A] absolute left-3 top-3" />
              </div>
            </div>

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
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="9876543210"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-r-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-1 text-[#4A3728]">Password</label>
              <div className="relative">
                <input
                  required
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <Lock className="w-4 h-4 text-[#7A6A5A] absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-1 text-[#4A3728]">Confirm Password</label>
              <div className="relative">
                <input
                  required
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Repeat your password"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
                <Lock className="w-4 h-4 text-[#7A6A5A] absolute left-3 top-3" />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2 text-[#7A6A5A] cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  required
                  className="mt-0.5 accent-[#B9613F]"
                />
                <span>
                  I agree to {SITE_NAME}&apos;s{" "}
                  <Link href="/terms" className="text-[#B9613F] underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-[#B9613F] underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-craft disabled:opacity-60"
            >
              {loading ? (
                <span>Sending Verification OTP...</span>
              ) : (
                <>
                  <span>Verify Mobile via OTP</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyAndRegister} className="space-y-4 text-xs">
            <div className="p-3 bg-[#ECE3D2]/60 rounded-craft text-center space-y-1">
              <p className="font-semibold text-[#4A3728]">Enter 6-Digit Verification Code</p>
              <p className="text-[#7A6A5A]">
                Sent via SMS to +91 {formData.phone}
              </p>
              {mockHint && <p className="text-[11px] font-mono text-[#B9613F]">{mockHint}</p>}
            </div>

            <input
              required
              type="text"
              maxLength={6}
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              placeholder="Enter 6-digit OTP"
              className="w-full text-center tracking-widest text-lg font-mono py-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
            />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep("details")}
                className="w-1/3 py-2.5 border border-[#E3D8C6] rounded-craft text-[#4A3728] hover:bg-[#F6F0E6] font-medium"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-craft"
              >
                {loading ? <span>Verifying...</span> : <span>Confirm & Complete</span>}
              </button>
            </div>
          </form>
        )}

        <div className="pt-2 text-center text-xs text-[#7A6A5A] border-t border-[#E3D8C6]">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-[#B9613F] font-semibold hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
