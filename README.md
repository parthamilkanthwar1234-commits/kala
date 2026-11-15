# Hastkala (हस्तकला) • Indian Handcrafted Heritage Marketplace

A multi-seller, artisanal marketplace for authentic Indian handmade crafts, connecting rural and urban master craftspeople directly with patrons. Built with Next.js 14 App Router, TypeScript, Tailwind CSS, Supabase RLS schema, and Cashfree Payments with **Cashfree Easy Split** (90% direct artisan share, 10% platform commission).

---

## 🎨 Design System

**LIGHT THEME ONLY** — Crafted like an editorial heritage brand rather than an AI template:
- **Cream Background**: `#F6F0E6`
- **Warm Off-White Surface**: `#FBF8F2`
- **Earthy Brown (Primary Text & Headings)**: `#4A3728`
- **Terracotta (CTA / Accent)**: `#B9613F`
- **Muted Sage Green (Secondary)**: `#7C8B6F`
- **Soft Sand Border**: `#E3D8C6`
- **Muted Text**: `#7A6A5A`
- **Typography**: Cormorant Garamond / Fraunces (Headings) + DM Sans / Inter (Body) via `next/font`
- **Aesthetic**: Thin 1px borders, humble 6–10px radii, editorial spacing, paper-like subtle grain, and large high-resolution craft photography.

---

## 🚀 Quick Start (Zero-Config Local Development)

Hastkala features resilient built-in mock providers for OTP, payments, and catalog data so you can clone and run it immediately without missing-key blockers:

```bash
# 1. Install dependencies
npm.cmd install

# 2. Run unit tests (Validates Cashfree Easy Split Rs 1,000 order = Rs 900 seller, Rs 100 platform)
npm.cmd test

# 3. Start local development server
npm.cmd run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables Configuration

Copy `.env.example` to `.env.local` to configure live credentials:

```bash
cp .env.example .env.local
```

### Environment Keys:

| Variable | Description | Default / Dev Fallback |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Base application URL | `http://localhost:3000` |
| `CASHFREE_APP_ID` | Cashfree Merchant App ID | Sandbox Mock Fallback |
| `CASHFREE_SECRET_KEY` | Cashfree Merchant Secret Key | Sandbox Mock Fallback |
| `CASHFREE_ENV` | `TEST` (sandbox) or `PROD` (production) | `TEST` |
| `CASHFREE_WEBHOOK_SECRET` | HMAC Secret for Cashfree Webhooks | Sandbox Mock Fallback |
| `NEXT_PUBLIC_PLATFORM_COMMISSION_PERCENT`| Platform commission percent | `10` |
| `SUPABASE_URL` | Supabase Project URL | Full SQL script provided |
| `SUPABASE_ANON_KEY` | Supabase Anonymous Client Key | Provided in Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Service Role Key | Provided in Supabase |
| `MSG91_AUTH_KEY` | MSG91 SMS OTP Authentication Key | Local Mock OTP (`123456`) |

> **Local Dev Convenience**: In development mode without MSG91 keys, mobile OTP is logged to the server console and displayed on screen. You can also type `123456` as the universal test code.

---

## 💳 Cashfree Easy Split Payment Flow

1. Customer adds items from one or multiple master artisans to their shopping bag.
2. Checkout groups items per artisan and computes:
   - **Seller Share**: `(Item Price × Quantity) × 90%`
   - **Platform Commission**: `(Item Price × Quantity) × 10%`
3. A Cashfree Easy Split order session is created server-side (`/api/checkout/create-order`) with vendor split payloads targeting each artisan's `cashfree_vendor_id`.
4. Webhooks (`/api/webhooks/cashfree`) verify HMAC-SHA256 signatures idempotently to confirm payment status and release vendor splits.
5. In case of cancellation or returns, the split is reversed and credited back to the customer's payment source.

> **Legal / Tax Note**: Marketplace TCS (Tax Collected at Source under Section 52 of the CGST Act) and Cashfree vendor payout agreements require formal legal/accounting review before live production.

---

## 🗄️ Supabase Database & Migrations

The complete PostgreSQL database schema with Row Level Security (RLS) policies for all 23+ tables is provided in:
`supabase/migrations/001_initial_schema.sql`

To deploy to your Supabase project:
1. Open your Supabase Dashboard -> **SQL Editor**.
2. Paste the contents of `supabase/migrations/001_initial_schema.sql` and click **Run**.
3. All tables, enum types, RLS security policies, and seed data (6 categories, 4 master artisans, 20 products, media, and inventory) will be configured instantly.

---

## 📦 GitHub Repository Setup

To publish this codebase to a new GitHub repository:

```bash
# 1. Initialize git (already tracked locally)
git init

# 2. Stage all files
git add .

# 3. Create your first commit
git commit -m "feat: complete Phase 0 design system and Phase 1 MVP marketplace engine"

# 4. Create a repository on github.com (e.g. 'hastkala-marketplace')
# 5. Link remote and push:
git remote add origin https://github.com/<your-username>/hastkala-marketplace.git
git branch -M main
git push -u origin main
```

---

## ▲ Deploying to Vercel

1. Log in to [vercel.com](https://vercel.com) and click **Add New** -> **Project**.
2. Import your GitHub repository (`hastkala-marketplace`).
3. Framework Preset: **Next.js** (Root Directory: `./`).
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL`: `https://your-domain.vercel.app`
   - `CASHFREE_APP_ID`: your Cashfree Sandbox / Production App ID
   - `CASHFREE_SECRET_KEY`: your Cashfree Secret Key
   - `CASHFREE_ENV`: `TEST` or `PROD`
   - `CASHFREE_WEBHOOK_SECRET`: your Cashfree webhook secret
   - `NEXT_PUBLIC_PLATFORM_COMMISSION_PERCENT`: `10`
   - `MSG91_AUTH_KEY`: your MSG91 Auth Key (optional)
   - `SUPABASE_URL`: your Supabase Project URL
   - `SUPABASE_ANON_KEY`: your Supabase Anon Key
5. Click **Deploy**.
6. In your Cashfree Merchant Dashboard, configure the Webhook Notification URL to:
   `https://your-domain.vercel.app/api/webhooks/cashfree`

---

## 🏛️ Phase 2 Features (Artisan Storefronts, Seller Portal & Returns)

1. **Master Artisan Storefronts (`/artisan/[storeSlug]`)**:
   - Tabbed layout: **Catalog**, **Heritage & Studio**, **Techniques & GI Provenance**, **Collector Reviews**.
   - Interactive artisan follow button with live follower counter.
   - Atelier-specific product search and category filters.
   - Direct bespoke commission modal linking patrons directly to master makers.
2. **Artisan Seller Portal (`/seller/*`)**:
   - **Dashboard (`/seller/dashboard`)**: Financial overview (Gross Sales, 90% Net Payouts, 10% Platform fee, Cashfree vendor settlement status) and real-time orders queue.
   - **Products CRUD (`/seller/products`)**: Filter by status (Published, Draft, Out of Stock), in-line stock quantity updates, and "Add Handcrafted Piece" modal with live 90% artisan split preview.
   - **Orders & Fulfilment (`/seller/orders`)**: Status tabs (Confirmed, In Crafting, Shipped, Delivered) and "Ship with Tracking" modal (Blue Dart, India Post Speed Post, DTDC, Delhivery).
   - **Bespoke Customisations (`/seller/customisations`)**: Patron request queue, custom price quotation tool, crafting lead days submission, and accept/decline actions.
   - **Returns & Disputes (`/seller/returns`)**: Photo evidence inspector, Cashfree split reversal calculator, 1-click refund approval, replacement offer, and Hastkala admin mediation escalation.
   - **Cashfree Payouts Ledger (`/seller/payouts`)**: Itemised ledger of settled orders, 10% platform fee, 1% GST TCS deductions, bank transfer reference IDs, and CSV tax statement export.
3. **Patron Experience & Trust**:
   - **Verified Reviews Engine (`components/craft/ReviewModal.tsx`)**: 1-to-5 star rating, headline, detailed comment, and unboxing photo preview integrated on product pages and order history.
   - **Patron Returns Tracker (`/returns`)**: Resolution center tracking return claims and Cashfree payment refund status.
   - **Patron Wishlist (`/wishlist`)**: Saved masterworks collection with direct "Add to Cart" triggers.
   - **Patron Profile (`/account`)**: Address book manager, verified OTP badge, and quick shortcuts.

---

## 🧪 Phase 0, Phase 1 & Phase 2 Manual Test Checklist

- [x] **Dev Server**: Starts cleanly with zero errors on `http://localhost:3000`.
- [x] **Unit Tests**: `npm.cmd test` passes 100% (Cashfree Easy Split ₹1,000 order = ₹900 seller, ₹100 platform).
- [x] **Production Build**: `npm.cmd run build` successfully compiles all 33 static and dynamic routes.
- [x] **Homepage (`/`)**: Hero, craft categories, featured products, "Made By Story" spotlight, reels teaser, and regional discovery links render.
- [x] **Shop (`/shop`)**: Multi-faceted filtering by technique, region, price range, rating, customisability, and live search keyword.
- [x] **Product Detail (`/product/[slug]`)**: High-res image gallery, GI provenance, artisan maker card, specifications, bespoke customisation request modal, and patron reviews with "Write a Review" modal.
- [x] **Multi-Seller Cart (`/cart`)**: Items automatically grouped by artisan atelier, dynamic subtotal, and free shipping progress bar.
- [x] **Cashfree Checkout (`/checkout`)**: Shipping address validation, Cashfree Easy Split breakdown preview, UPI / Card / Net Banking / COD selection, and sandbox payment simulation.
- [x] **Order Success (`/checkout/success`)**: Order placed confirmation, Cashfree payment reference, and printable GST invoice.
- [x] **Order Tracking (`/orders/[id]`)**: Animated milestone tracker (Placed -> Confirmed -> Crafting -> Dispatched -> Delivered), India Post tracking code, cancellation refund, and direct "Review Artifact" + "Return / Replace" actions.
- [x] **Customer Registration (`/auth/register`)**: Patron registration with 6-digit phone OTP verification (Mock provider fallback or live MSG91).
- [x] **Seller Onboarding Wizard (`/seller/onboard`)**: 5-step wizard with local draft auto-saving, business details, storefront story, craft techniques, and Cashfree vendor KYC simulator.
- [x] **Artisan Storefront (`/artisan/ajrakhpur-heritage`)**: Multi-tab store with catalog, heritage story, techniques, collector reviews, and bespoke commission modal.
- [x] **Seller Dashboard (`/seller/dashboard`)**: Financial metrics, 90% net earnings, recent orders queue.
- [x] **Seller Products CRUD (`/seller/products`)**: Add new handcrafted piece modal with photo, price, lead time, and stock editing.
- [x] **Seller Orders & Dispatch (`/seller/orders`)**: Fulfilment tabs and carrier dispatch modal with consignment tracking number.
- [x] **Seller Customisations (`/seller/customisations`)**: Patron bespoke enquiries queue with custom quotation proposal and lead days.
- [x] **Seller Returns & Disputes (`/seller/returns`)**: Photo evidence review, Cashfree split reversal calculator, refund approval, and admin mediation contest.
- [x] **Seller Cashfree Payouts (`/seller/payouts`)**: Automated T+1 settlement ledger, 10% platform fee, 1% GST TCS deductions, and export statement.
- [x] **Patron Returns Center (`/returns`)**: Track active return/refund claims and Cashfree gateway credits.
- [x] **Patron Wishlist (`/wishlist`)**: Saved craft pieces with quick bag addition.
- [x] **Patron Account (`/account`)**: Profile info, delivery address editor, and quick links.
- [x] **Policy Pages**: Cancellation (`/policies/cancellation`), Returns (`/policies/returns`), Refunds (`/policies/refunds`), Terms (`/terms`), Privacy (`/privacy`), and Sell (`/sell`).
