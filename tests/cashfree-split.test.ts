import { describe, it, expect } from "vitest";
import {
  calculateMarketplaceSplit,
  type SplitItemInput,
} from "../lib/payments/cashfree-split";

describe("Cashfree Easy Split Marketplace Engine", () => {
  it("computes exact Rs 1,000 order with 10% commission: Rs 900 seller share and Rs 100 platform commission", () => {
    // Required Specification Test Case
    const testItems: SplitItemInput[] = [
      {
        productId: "prod-test-01",
        sellerId: "seller-ajrakhpur",
        storeName: "Ajrakhpur Heritage",
        cashfreeVendorId: "CF_VENDOR_AJRAKH_01",
        unitPrice: 1000,
        quantity: 1,
      },
    ];

    const result = calculateMarketplaceSplit(testItems, 10);

    expect(result.grossAmount).toBe(1000);
    expect(result.totalPlatformCommission).toBe(100);
    expect(result.totalSellerAmount).toBe(900);
    expect(result.vendorSplits).toHaveLength(1);
    expect(result.vendorSplits[0].vendorId).toBe("CF_VENDOR_AJRAKH_01");
    expect(result.vendorSplits[0].sellerAmount).toBe(900);
    expect(result.vendorSplits[0].platformCommission).toBe(100);
    expect(result.cashfreeSplitPayload).toEqual([
      {
        vendor_id: "CF_VENDOR_AJRAKH_01",
        amount: 900,
      },
    ]);
  });

  it("accurately splits multi-seller cart across separate artisan vendors", () => {
    // Two distinct artisan sellers in one cart:
    // Seller 1: Rs 2,000 item at 10% commission -> Rs 1,800 to Seller 1, Rs 200 platform
    // Seller 2: Rs 3,500 item at 10% commission -> Rs 3,150 to Seller 2, Rs 350 platform
    // Gross: Rs 5,500, Platform: Rs 550, Sellers: Rs 4,950
    const items: SplitItemInput[] = [
      {
        productId: "prod-textiles",
        sellerId: "seller-ismail",
        storeName: "Ajrakhpur Heritage",
        cashfreeVendorId: "CF_VENDOR_AJRAKH_01",
        unitPrice: 1000,
        quantity: 2, // Total: 2000
      },
      {
        productId: "prod-painting",
        sellerId: "seller-sunita",
        storeName: "Mithila Smriti",
        cashfreeVendorId: "CF_VENDOR_MITHILA_02",
        unitPrice: 3500,
        quantity: 1, // Total: 3500
      },
    ];

    const result = calculateMarketplaceSplit(items, 10);

    expect(result.grossAmount).toBe(5500);
    expect(result.totalPlatformCommission).toBe(550);
    expect(result.totalSellerAmount).toBe(4950);
    expect(result.vendorSplits).toHaveLength(2);

    const vendor1 = result.vendorSplits.find((v) => v.vendorId === "CF_VENDOR_AJRAKH_01");
    const vendor2 = result.vendorSplits.find((v) => v.vendorId === "CF_VENDOR_MITHILA_02");

    expect(vendor1?.sellerAmount).toBe(1800);
    expect(vendor1?.platformCommission).toBe(200);

    expect(vendor2?.sellerAmount).toBe(3150);
    expect(vendor2?.platformCommission).toBe(350);

    expect(result.cashfreeSplitPayload).toEqual([
      { vendor_id: "CF_VENDOR_AJRAKH_01", amount: 1800 },
      { vendor_id: "CF_VENDOR_MITHILA_02", amount: 3150 },
    ]);
  });

  it("handles empty items array gracefully", () => {
    const result = calculateMarketplaceSplit([]);
    expect(result.grossAmount).toBe(0);
    expect(result.totalSellerAmount).toBe(0);
    expect(result.totalPlatformCommission).toBe(0);
    expect(result.vendorSplits).toEqual([]);
    expect(result.cashfreeSplitPayload).toEqual([]);
  });
});
