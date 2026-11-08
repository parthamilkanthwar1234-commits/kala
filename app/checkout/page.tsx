"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  ArrowRight,
  CreditCard,
  QrCode,
  Building,
  Banknote,
  Sparkles,
  Store,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useCart } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { SITE_NAME } from "@/config/site";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shippingFee, total, itemsByStore, clearCart } = useCart();

  // Form State
  const [formData, setFormData] = useState({
    fullName: "Arundhati Varma",
    phone: "9876543210",
    email: "arundhati.varma@example.com",
    addressLine1: "Flat 402, Magnolia Enclave, Indiranagar",
    addressLine2: "12th Main Road, Near Craft Council",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560038",
    paymentMethod: "upi", // 'upi' | 'card' | 'netbanking' | 'cod'
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [showSimulatedModal, setShowSimulatedModal] = useState(false);
  const [createdOrderDetails, setCreatedOrderDetails] = useState<any>(null);

  const storeKeys = Object.keys(itemsByStore);

  if (items.length === 0 && !createdOrderDetails) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#4A3728]">No Items to Checkout</h1>
        <p className="text-xs text-[#7A6A5A]">Please add handcrafted treasures to your bag first.</p>
        <Link
          href="/shop"
          className="inline-block px-6 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const response = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customer: {
            name: formData.fullName,
            phone: formData.phone,
            email: formData.email,
          },
          shippingAddress: {
            fullName: formData.fullName,
            phone: formData.phone,
            addressLine1: formData.addressLine1,
            addressLine2: formData.addressLine2,
            city: formData.city,
            state: formData.state,
            postalCode: formData.postalCode,
            country: "India",
          },
          paymentMethod: formData.paymentMethod,
        }),
      });

      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || "Failed to initiate Cashfree order.");
      }

      setCreatedOrderDetails(data);
      setShowSimulatedModal(true);
    } catch (err: any) {
      alert(`Checkout Error: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // Complete Payment Simulation
  const finalizeOrderPayment = (status: "success" | "failed") => {
    if (status === "failed") {
      setShowSimulatedModal(false);
      alert("Payment cancelled or declined. You can choose another method or retry.");
      return;
    }

    // Save order in client persistent history
    const completedOrder = {
      id: createdOrderDetails.orderId,
      orderNumber: createdOrderDetails.orderNumber,
      customerName: formData.fullName,
      customerPhone: formData.phone,
      customerEmail: formData.email,
      shippingAddress: {
        fullName: formData.fullName,
        phone: formData.phone,
        addressLine1: formData.addressLine1,
        addressLine2: formData.addressLine2,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: "India",
      },
      items: items.map((it) => ({
        id: `item_${it.product.id}_${Date.now()}`,
        productId: it.product.id,
        productTitle: it.product.title,
        productImage: it.product.images[0],
        storeId: it.product.storeId,
        storeName: it.product.store?.storeName || "Master Artisan",
        sellerId: it.product.store?.sellerId || it.product.storeId,
        quantity: it.quantity,
        unitPrice: it.product.price,
        totalPrice: it.product.price * it.quantity,
        sellerAmount: Math.round(it.product.price * it.quantity * 0.9),
        platformCommission: Math.round(it.product.price * it.quantity * 0.1),
        status: "confirmed",
      })),
      subtotal,
      shippingFee,
      totalAmount: total,
      status: "confirmed",
      paymentStatus: "success",
      paymentMethod: formData.paymentMethod.toUpperCase(),
      cashfreeOrderId: createdOrderDetails.orderId,
      createdAt: new Date().toISOString(),
      trackingNumber: `EXP-IN-${Math.floor(100000 + Math.random() * 900000)}`,
      carrierName: "India Post Speed Post / Delhivery Artisan Express",
    };

    try {
      const existing = JSON.parse(localStorage.getItem("hastkala_orders") || "[]");
      localStorage.setItem("hastkala_orders", JSON.stringify([completedOrder, ...existing]));
    } catch (e) {
      console.error("Could not write order history", e);
    }

    clearCart();
    router.push(`/checkout/success?order_id=${createdOrderDetails.orderId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E3D8C6] pb-4 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Complete Your Handcrafted Order
          </h1>
          <p className="text-xs text-[#7A6A5A] mt-1">
            Safe 256-bit SSL encrypted checkout with Cashfree Easy Split
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#7C8B6F] font-semibold bg-[#7C8B6F]/10 px-3 py-1.5 rounded-full border border-[#7C8B6F]/20">
          <Lock className="w-3.5 h-3.5" />
          <span>Secure Gateway</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT: Shipping Details & Payment Options */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Patron & Shipping Address */}
          <div className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-6 space-y-5">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-3 flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#B9613F]" />
              <span>1. Insured Delivery Address</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Full Name</label>
                <input
                  required
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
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
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-r-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold block mb-1 text-[#4A3728]">Email Address (for GST invoice)</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold block mb-1 text-[#4A3728]">Flat / House / Street Address</label>
                <input
                  required
                  type="text"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">Landmark / Area (Optional)</label>
                <input
                  type="text"
                  name="addressLine2"
                  value={formData.addressLine2}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">City</label>
                <input
                  required
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">State</label>
                <input
                  required
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-[#4A3728]">PIN Code</label>
                <input
                  required
                  type="text"
                  maxLength={6}
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                />
              </div>
            </div>
          </div>

          {/* 2. Payment Method (Cashfree Easy Split) */}
          <div className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-3 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#B9613F]" />
              <span>2. Payment Method (Cashfree Easy Split)</span>
            </h2>

            <div className="space-y-3">
              {/* UPI */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-craft border cursor-pointer transition-all ${
                  formData.paymentMethod === "upi"
                    ? "border-[#B9613F] bg-[#B9613F]/5 font-semibold text-[#4A3728]"
                    : "border-[#E3D8C6] bg-white text-[#7A6A5A]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === "upi"}
                    onChange={handleInputChange}
                    className="accent-[#B9613F]"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#4A3728]">Instant UPI / QR Code</p>
                    <p className="text-[11px] text-[#7A6A5A]">Google Pay, PhonePe, Paytm, BHIM</p>
                  </div>
                </div>
                <QrCode className="w-5 h-5 text-[#B9613F]" />
              </label>

              {/* Cards */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-craft border cursor-pointer transition-all ${
                  formData.paymentMethod === "card"
                    ? "border-[#B9613F] bg-[#B9613F]/5 font-semibold text-[#4A3728]"
                    : "border-[#E3D8C6] bg-white text-[#7A6A5A]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={handleInputChange}
                    className="accent-[#B9613F]"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#4A3728]">Credit & Debit Cards</p>
                    <p className="text-[11px] text-[#7A6A5A]">RuPay, Visa, MasterCard</p>
                  </div>
                </div>
                <CreditCard className="w-5 h-5 text-[#B9613F]" />
              </label>

              {/* Net Banking */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-craft border cursor-pointer transition-all ${
                  formData.paymentMethod === "netbanking"
                    ? "border-[#B9613F] bg-[#B9613F]/5 font-semibold text-[#4A3728]"
                    : "border-[#E3D8C6] bg-white text-[#7A6A5A]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="netbanking"
                    checked={formData.paymentMethod === "netbanking"}
                    onChange={handleInputChange}
                    className="accent-[#B9613F]"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#4A3728]">Net Banking</p>
                    <p className="text-[11px] text-[#7A6A5A]">All major Indian banks (SBI, HDFC, ICICI, etc.)</p>
                  </div>
                </div>
                <Building className="w-5 h-5 text-[#B9613F]" />
              </label>

              {/* Cash On Delivery */}
              <label
                className={`flex items-center justify-between p-3.5 rounded-craft border cursor-pointer transition-all ${
                  formData.paymentMethod === "cod"
                    ? "border-[#B9613F] bg-[#B9613F]/5 font-semibold text-[#4A3728]"
                    : "border-[#E3D8C6] bg-white text-[#7A6A5A]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleInputChange}
                    className="accent-[#B9613F]"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#4A3728]">Cash on Delivery (COD)</p>
                    <p className="text-[11px] text-[#7A6A5A]">Pay in cash upon physical doorstep delivery</p>
                  </div>
                </div>
                <Banknote className="w-5 h-5 text-[#B9613F]" />
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT: Order Split Summary & Confirmation */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FBF8F2] rounded-craft border border-[#E3D8C6] p-6 space-y-6 sticky top-28">
            <h2 className="font-serif text-xl font-semibold text-[#4A3728] border-b border-[#E3D8C6] pb-3">
              Order Allocation & Split
            </h2>

            {/* Split breakdown per seller */}
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6A5A]">
                Artisans in this Checkout ({storeKeys.length})
              </p>
              {storeKeys.map((storeId) => {
                const group = itemsByStore[storeId];
                const groupTotal = group.items.reduce(
                  (acc, it) => acc + it.product.price * it.quantity,
                  0
                );
                const sellerShare = Math.round(groupTotal * 0.9);
                const platformFee = Math.round(groupTotal * 0.1);

                return (
                  <div
                    key={storeId}
                    className="p-3 bg-white border border-[#E3D8C6] rounded-craft text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between font-semibold text-[#4A3728]">
                      <span className="flex items-center gap-1.5">
                        <Store className="w-3.5 h-3.5 text-[#B9613F]" />
                        {group.storeName}
                      </span>
                      <span>{formatPrice(groupTotal)}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#7C8B6F]">
                      <span>Direct Artisan Share (90%)</span>
                      <span className="font-medium">{formatPrice(sellerShare)}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#7A6A5A]">
                      <span>Platform Commission (10%)</span>
                      <span>{formatPrice(platformFee)}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total Summary */}
            <div className="border-t border-[#E3D8C6] pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-[#7A6A5A]">
                <span>Total Items Value</span>
                <span className="font-semibold text-[#4A3728]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#7A6A5A]">
                <span>Pan-India Insured Shipping</span>
                <span className="font-semibold text-[#4A3728]">
                  {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="border-t border-[#E3D8C6] pt-2 flex justify-between text-base font-bold text-[#4A3728]">
                <span>Grand Total to Pay</span>
                <span className="text-[#B9613F]">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3.5 px-4 bg-[#B9613F] text-white rounded-craft text-sm font-semibold hover:bg-[#A35334] transition-colors flex items-center justify-center gap-2 shadow-craft disabled:opacity-70"
            >
              {isProcessing ? (
                <span>Generating Cashfree Session...</span>
              ) : (
                <>
                  <span>Authorize Payment • {formatPrice(total)}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="p-3 bg-[#7C8B6F]/10 border border-[#7C8B6F]/25 rounded-craft text-[11px] text-[#4A3728] space-y-1">
              <div className="flex items-center gap-1 font-semibold text-[#7C8B6F]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Cashfree Escrow Guarantee</span>
              </div>
              <p className="text-[#7A6A5A]">
                Customer payments are held safely in escrow and split directly into vendor accounts
                upon verified dispatch.
              </p>
            </div>
          </div>
        </div>
      </form>

      {/* CASHFREE PAYMENT GATEWAY MODAL (Sandbox / Simulator) */}
      {showSimulatedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-md w-full p-6 space-y-5 shadow-craft-modal">
            {/* Header */}
            <div className="border-b border-[#E3D8C6] pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#B9613F]">
                  Cashfree Payments • Easy Split Sandbox
                </p>
                <h3 className="font-serif text-lg font-semibold text-[#4A3728]">
                  Authorize ₹{createdOrderDetails?.totalAmount}
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#7C8B6F]/20 text-[#7C8B6F] text-[10px] font-bold">
                SANDBOX
              </span>
            </div>

            {/* Split Summary info inside dialog */}
            <div className="p-3.5 bg-white border border-[#E3D8C6] rounded-craft text-xs space-y-2">
              <p className="font-semibold text-[#4A3728]">Marketplace Easy Split Allocations:</p>
              {createdOrderDetails?.splitResult?.vendorSplits?.map((vs: any, idx: number) => (
                <div key={idx} className="flex justify-between text-[11px] text-[#7A6A5A]">
                  <span>{vs.storeName} ({vs.vendorId})</span>
                  <span className="font-semibold text-[#4A3728]">₹{vs.sellerAmount}</span>
                </div>
              ))}
              <div className="border-t border-[#E3D8C6] pt-1 flex justify-between text-[11px] text-[#7C8B6F] font-semibold">
                <span>Platform Commission (10%)</span>
                <span>₹{createdOrderDetails?.splitResult?.totalPlatformCommission}</span>
              </div>
            </div>

            <p className="text-xs text-[#7A6A5A]">
              In local development mode, this simulates the Cashfree PG Webhook callback and
              settlement trigger.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => finalizeOrderPayment("failed")}
                className="flex-1 py-2.5 border border-[#E3D8C6] rounded-craft text-xs font-semibold text-[#4A3728] hover:bg-[#F6F0E6]"
              >
                Simulate Decline
              </button>
              <button
                type="button"
                onClick={() => finalizeOrderPayment("success")}
                className="flex-1 py-2.5 bg-[#7C8B6F] text-white rounded-craft text-xs font-semibold hover:bg-[#627056] shadow-craft flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simulate Success</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
