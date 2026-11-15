export type UserRole = "customer" | "seller" | "admin";
export type SellerKycStatus = "draft" | "pending" | "verified" | "action_required";
export type ProductStatus = "draft" | "published" | "unlisted" | "archived";
export type OrderStatus =
  | "pending"
  | "payment_pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";
export type PaymentStatus = "pending" | "success" | "failed" | "refunded";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  iconName: string;
  itemCount?: number;
}

export interface Store {
  id: string;
  sellerId: string;
  storeName: string;
  slug: string;
  tagline: string;
  brandStory: string;
  logoUrl: string;
  bannerUrl: string;
  city: string;
  state: string;
  craftTradition: string;
  rating: number;
  totalReviews: number;
  isFeatured: boolean;
  yearsActive?: number;
  instagramHandle?: string;
  cashfreeVendorId?: string;
  kycStatus?: SellerKycStatus;
}

export interface Product {
  id: string;
  storeId: string;
  categoryId: string;
  title: string;
  slug: string;
  description: string;
  craftTechnique: string;
  material: string;
  dimensions: string;
  weightGrams: number;
  originRegion: string;
  price: number;
  compareAtPrice?: number;
  isCustomisable: boolean;
  leadTimeDays: number;
  status: ProductStatus;
  rating: number;
  reviewCount: number;
  images: string[];
  stockQuantity: number;
  store?: Store;
  category?: Category;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customisationNote?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  storeId: string;
  storeName: string;
  sellerId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  sellerAmount: number;
  platformCommission: number;
  customisationNote?: string;
  status: OrderStatus;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  cashfreeOrderId?: string;
  cashfreePaymentId?: string;
  createdAt: string;
  trackingNumber?: string;
  carrierName?: string;
  estimatedDelivery?: string;
  cancellationReason?: string;
}

export interface Review {
  id: string;
  productId: string;
  storeId: string;
  customerName: string;
  customerCity: string;
  rating: number;
  title: string;
  comment: string;
  isVerifiedPurchase: boolean;
  createdAt: string;
  images?: string[];
}

export type ReturnReason =
  | "damaged_in_transit"
  | "wrong_item"
  | "not_as_described"
  | "quality_issue"
  | "change_of_mind";

export type ReturnStatus =
  | "pending_artisan_review"
  | "approved"
  | "replacement_approved"
  | "rejected"
  | "refund_processed"
  | "disputed";

export interface ReturnRequest {
  id: string;
  orderId: string;
  orderNumber: string;
  orderItemId: string;
  productId: string;
  productTitle: string;
  productImage: string;
  storeId: string;
  storeName: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  reason: ReturnReason;
  detailedNote: string;
  evidenceImages: string[];
  status: ReturnStatus;
  requestedAction: "refund" | "replacement";
  refundAmount: number;
  sellerSplitReversal: number;
  platformFeeReversal: number;
  sellerResponseNote?: string;
  adminMediationNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PayoutSettlement {
  id: string;
  settlementNumber: string;
  orderId: string;
  orderNumber: string;
  storeId: string;
  grossAmount: number;
  platformCommission: number; // 10%
  tcsDeduction: number; // 1% GST TCS
  netSettledAmount: number; // 90% minus TCS
  cashfreeTransferId: string;
  status: "settled" | "in_escrow" | "reversed_for_return" | "processing";
  settledAt: string;
  bankAccountMasked: string;
}
