"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Store,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Save,
  Building,
  Sparkles,
  MapPin,
  Lock,
  Upload,
} from "lucide-react";
import { SITE_NAME } from "@/config/site";

export default function SellerOnboardingWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Account
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    otpVerified: false,
    otpCode: "",
    // Step 2: Business Info
    brandName: "",
    businessType: "Individual Artisan", // Individual Artisan | Self Help Group | Heritage Collective | Family Workshop
    yearsActive: "5",
    description: "",
    instagramHandle: "",
    website: "",
    // Step 3: Storefront
    logoUrl: "",
    bannerUrl: "",
    brandStory: "",
    city: "",
    state: "",
    primaryLanguage: "Hindi / English",
    // Step 4: Craft & Product Catalog
    craftTechnique: "Ajrakh Handblock Printing",
    primaryMaterial: "Modal Silk & Natural Indigo",
    offersCustomisation: true,
    priceRangeMin: 1500,
    priceRangeMax: 8000,
    // Step 5: Cashfree KYC & Payout
    cashfreeVendorId: "",
    sellerStatus: "draft", // draft | pending | verified | action_required
  });

  // Restore saved draft on load
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hastkala_seller_draft");
      if (saved) {
        setFormData(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Draft restore error", e);
    }
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem("hastkala_seller_draft", JSON.stringify(formData));
      setSaveSuccessNotice(true);
      setTimeout(() => setSaveSuccessNotice(false), 2000);
    } catch (e) {
      console.error("Save draft error", e);
    }
  };

  const nextStep = () => {
    handleSaveDraft();
    setCurrentStep((s) => Math.min(5, s + 1));
  };

  const prevStep = () => {
    setCurrentStep((s) => Math.max(1, s - 1));
  };

  const handleSimulateCashfreeKYC = () => {
    const generatedVendorId = `CF_VENDOR_${formData.brandName.replace(/\s+/g, "_").toUpperCase().slice(0, 10)}_${Date.now().toString().slice(-4)}`;
    setFormData((prev) => ({
      ...prev,
      cashfreeVendorId: generatedVendorId,
      sellerStatus: "verified",
    }));
    handleSaveDraft();
  };

  const stepsList = [
    { num: 1, title: "Artisan Account" },
    { num: 2, title: "Heritage Business" },
    { num: 3, title: "Storefront & Story" },
    { num: 4, title: "Craft Materials" },
    { num: 5, title: "Cashfree Payout KYC" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E3D8C6] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            Artisan Onboarding Guild
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Create Your Handcrafted Storefront
          </h1>
        </div>

        <button
          onClick={handleSaveDraft}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#E3D8C6] rounded-craft text-xs font-semibold text-[#4A3728] hover:bg-[#F6F0E6] self-start sm:self-auto"
        >
          <Save className="w-3.5 h-3.5 text-[#B9613F]" />
          <span>{saveSuccessNotice ? "Draft Saved!" : "Save & Resume Later"}</span>
        </button>
      </div>

      {/* Wizard Progress Steps Indicator */}
      <div className="grid grid-cols-5 gap-2 border-b border-[#E3D8C6] pb-6">
        {stepsList.map((st) => (
          <div
            key={st.num}
            className={`text-center space-y-1 cursor-pointer ${
              currentStep === st.num
                ? "text-[#B9613F] font-semibold"
                : currentStep > st.num
                ? "text-[#7C8B6F]"
                : "text-[#7A6A5A]/60"
            }`}
            onClick={() => setCurrentStep(st.num)}
          >
            <div
              className={`w-7 h-7 mx-auto rounded-full text-xs flex items-center justify-center font-bold transition-all ${
                currentStep === st.num
                  ? "bg-[#B9613F] text-white ring-4 ring-[#B9613F]/15"
                  : currentStep > st.num
                  ? "bg-[#7C8B6F] text-white"
                  : "bg-[#ECE3D2] text-[#7A6A5A]"
              }`}
            >
              {currentStep > st.num ? <CheckCircle2 className="w-4 h-4" /> : st.num}
            </div>
            <p className="text-[11px] truncate hidden sm:block">{st.title}</p>
          </div>
        ))}
      </div>

      {/* Main Step Container */}
      <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 sm:p-10 space-y-6 shadow-craft">
        {/* STEP 1: Artisan Account & OTP */}
        {currentStep === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-serif text-2xl text-[#4A3728]">Step 1: Master Artisan Account</h2>
              <p className="text-xs text-[#7A6A5A]">
                Primary contact details for order notifications and dispatch alerts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="font-semibold block mb-1 text-[#4A3728]">Master Artisan / Custodian Full Name</label>
                <input
                  type="text"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  placeholder="e.g. Master Ismail Mohammad Khatri"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Official Contact Mobile (+91)</label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleInputChange}
                  placeholder="9825012341"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Email Address</label>
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleInputChange}
                  placeholder="atelier@craftguild.in"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Business Info */}
        {currentStep === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-serif text-2xl text-[#4A3728]">Step 2: Heritage Enterprise Details</h2>
              <p className="text-xs text-[#7A6A5A]">
                Help patrons understand your lineage and workshop establishment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Atelier / Brand Name</label>
                <input
                  type="text"
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleInputChange}
                  placeholder="e.g. Ajrakhpur Heritage"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Entity Structure</label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                >
                  <option value="Individual Artisan">Individual Master Artisan</option>
                  <option value="Self Help Group">Women Self-Help Group (SHG)</option>
                  <option value="Heritage Collective">Generational Heritage Collective</option>
                  <option value="Family Workshop">Family Run Atelier</option>
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Generations / Years Active</label>
                <input
                  type="text"
                  name="yearsActive"
                  value={formData.yearsActive}
                  onChange={handleInputChange}
                  placeholder="e.g. 28 years (9 generations)"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Instagram Handle (Optional)</label>
                <input
                  type="text"
                  name="instagramHandle"
                  value={formData.instagramHandle}
                  onChange={handleInputChange}
                  placeholder="@ajrakhpur_heritage"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold block mb-1 text-[#4A3728]">Brief Business Overview</label>
                <textarea
                  rows={3}
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your craft heritage and team size..."
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Storefront Setup */}
        {currentStep === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-serif text-2xl text-[#4A3728]">Step 3: Storefront & Brand Story</h2>
              <p className="text-xs text-[#7A6A5A]">
                This is the sacred story patrons read when visiting your unique public storefront.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Workshop City / Village</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="e.g. Ajrakhpur"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="e.g. Gujarat"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold block mb-1 text-[#4A3728]">The Maker&apos;s Brand Story</label>
                <textarea
                  rows={4}
                  name="brandStory"
                  value={formData.brandStory}
                  onChange={handleInputChange}
                  placeholder="Tell the story of how your ancestors learned this craft, the natural raw materials you harvest, and how each piece comes alive..."
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Craft Techniques & Materials */}
        {currentStep === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-serif text-2xl text-[#4A3728]">Step 4: Craft Techniques & Materials</h2>
              <p className="text-xs text-[#7A6A5A]">
                Classify your handcrafting methods so patrons can search by authentic GI criteria.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Primary Craft Technique</label>
                <input
                  type="text"
                  name="craftTechnique"
                  value={formData.craftTechnique}
                  onChange={handleInputChange}
                  placeholder="e.g. 16-Stage Resist Block Printing"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Primary Materials Used</label>
                <input
                  type="text"
                  name="primaryMaterial"
                  value={formData.primaryMaterial}
                  onChange={handleInputChange}
                  placeholder="e.g. Desi Cotton, Harda, Pomegranate Rind"
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-medium text-[#4A3728]">
                  <input
                    type="checkbox"
                    name="offersCustomisation"
                    checked={formData.offersCustomisation}
                    onChange={handleInputChange}
                    className="accent-[#B9613F]"
                  />
                  <span>We accept bespoke customisation requests from patrons</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Cashfree Verification & Payout */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-[#4A3728]">
                Step 5: Cashfree Easy Split Settlement Onboarding
              </h2>
              <p className="text-xs text-[#7A6A5A]">
                Automated marketplace settlements directly to your registered bank account.
              </p>
            </div>

            {/* Critical Privacy Notice */}
            <div className="p-4 rounded-craft bg-[#ECE3D2]/60 border border-[#E3D8C6] space-y-2 text-xs text-[#4A3728]">
              <div className="flex items-center gap-2 font-semibold text-[#B9613F]">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Document Storage Architecture</span>
              </div>
              <p className="text-[#7A6A5A] leading-relaxed">
                In compliance with Indian marketplace data security guidelines, {SITE_NAME} never stores
                sensitive bank account numbers, cancelled cheques, or KYC documents on our servers.
                Artisans are linked via Cashfree&apos;s RBI-authorized marketplace vendor portal.
              </p>
            </div>

            {/* Status Card */}
            <div className="p-5 bg-white border border-[#E3D8C6] rounded-craft space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#4A3728]">Artisan KYC & Payout Status:</span>
                <span
                  className={`px-3 py-1 rounded-full uppercase font-bold text-[10px] ${
                    formData.sellerStatus === "verified"
                      ? "bg-[#7C8B6F]/20 text-[#627056] border border-[#7C8B6F]/30"
                      : "bg-[#ECE3D2] text-[#7A6A5A]"
                  }`}
                >
                  {formData.sellerStatus}
                </span>
              </div>

              {formData.cashfreeVendorId ? (
                <div className="space-y-1 pt-2 border-t border-[#E3D8C6]">
                  <p className="text-[#7A6A5A]">Cashfree Easy Split Vendor ID:</p>
                  <p className="font-mono text-xs font-bold text-[#4A3728]">
                    {formData.cashfreeVendorId}
                  </p>
                  <p className="text-[11px] text-[#7C8B6F] font-semibold mt-1">
                    ✓ Verified: You can now publish handcrafted listings and receive 90% direct settlements.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 pt-2 border-t border-[#E3D8C6]">
                  <p className="text-[#7A6A5A]">
                    Click below to generate and link your Cashfree Easy Split vendor identity in sandbox mode.
                  </p>
                  <button
                    type="button"
                    onClick={handleSimulateCashfreeKYC}
                    className="px-4 py-2.5 bg-[#7C8B6F] text-white rounded-craft font-semibold hover:bg-[#627056] transition-colors"
                  >
                    Authorize Cashfree Vendor Onboarding
                  </button>
                </div>
              )}
            </div>

            {formData.sellerStatus === "verified" && (
              <div className="pt-2 text-center">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] transition-colors shadow-craft"
                >
                  <span>Complete Onboarding & View Storefront</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-6 border-t border-[#E3D8C6] flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E3D8C6] rounded-craft text-xs font-semibold text-[#4A3728] hover:bg-[#F6F0E6]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Step</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 && (
            <button
              type="button"
              onClick={nextStep}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] shadow-craft"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
