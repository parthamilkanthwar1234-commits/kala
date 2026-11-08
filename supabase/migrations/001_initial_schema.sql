-- ==============================================================================
-- HASTKALA (हस्तकला) DATABASE INITIAL SCHEMA WITH ROW LEVEL SECURITY (RLS)
-- Multi-seller artisanal marketplace for handmade products across India
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUM TYPES
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('customer', 'seller', 'admin');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE seller_kyc_status AS ENUM ('draft', 'pending', 'verified', 'action_required');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE product_status AS ENUM ('draft', 'published', 'unlisted', 'archived');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE order_status AS ENUM ('pending', 'payment_pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE payment_status AS ENUM ('pending', 'success', 'failed', 'refunded');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE settlement_status AS ENUM ('pending', 'initiated', 'settled', 'reversed');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE return_reason AS ENUM ('damaged', 'wrong_item', 'not_as_described', 'not_delivered', 'change_of_mind');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE return_status AS ENUM ('pending', 'approved', 'rejected', 'inspection_pending', 'refunded');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 3. PROFILES & ADDRESSES
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  phone TEXT UNIQUE,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'customer',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS addresses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  landmark TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  country TEXT DEFAULT 'India',
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. SELLERS & STORES
CREATE TABLE IF NOT EXISTS sellers (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  brand_name TEXT NOT NULL,
  business_type TEXT NOT NULL, -- Individual Artisan, Self Help Group, Heritage Collective
  business_reg_number TEXT,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  years_active INT DEFAULT 1,
  instagram_handle TEXT,
  website TEXT,
  cashfree_vendor_id TEXT UNIQUE,
  kyc_status seller_kyc_status DEFAULT 'draft',
  commission_rate NUMERIC(5,2) DEFAULT 10.00,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
  store_name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  brand_story TEXT NOT NULL,
  logo_url TEXT,
  banner_url TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  craft_tradition TEXT NOT NULL,
  rating NUMERIC(3,2) DEFAULT 5.0,
  total_reviews INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CATEGORIES & PRODUCTS
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  icon_name TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  craft_technique TEXT NOT NULL,
  material TEXT NOT NULL,
  dimensions TEXT,
  weight_grams INT,
  origin_region TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  compare_at_price NUMERIC(10,2),
  is_customisable BOOLEAN DEFAULT false,
  lead_time_days INT DEFAULT 3,
  status product_status DEFAULT 'published',
  rating NUMERIC(3,2) DEFAULT 5.0,
  review_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  media_url TEXT NOT NULL,
  media_type TEXT DEFAULT 'image',
  is_thumbnail BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inventory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID UNIQUE NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku TEXT UNIQUE NOT NULL,
  stock_quantity INT NOT NULL DEFAULT 5,
  low_stock_threshold INT DEFAULT 2,
  is_in_stock BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CARTS & ITEMS
CREATE TABLE IF NOT EXISTS carts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cart_id UUID NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INT NOT NULL DEFAULT 1,
  customisation_note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ORDERS, ITEMS & SPLITS
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES profiles(id),
  order_number TEXT UNIQUE NOT NULL,
  total_amount NUMERIC(10,2) NOT NULL,
  discount_amount NUMERIC(10,2) DEFAULT 0,
  shipping_fee NUMERIC(10,2) DEFAULT 0,
  tax_amount NUMERIC(10,2) DEFAULT 0,
  net_amount NUMERIC(10,2) NOT NULL,
  status order_status DEFAULT 'pending',
  shipping_address JSONB NOT NULL,
  tracking_number TEXT,
  carrier_name TEXT,
  estimated_delivery TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  store_id UUID NOT NULL REFERENCES stores(id),
  seller_id UUID NOT NULL REFERENCES sellers(id),
  quantity INT NOT NULL DEFAULT 1,
  unit_price NUMERIC(10,2) NOT NULL,
  total_price NUMERIC(10,2) NOT NULL,
  seller_amount NUMERIC(10,2) NOT NULL, -- 90% (gross minus commission)
  platform_commission NUMERIC(10,2) NOT NULL, -- 10%
  customisation_note TEXT,
  status order_status DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. PAYMENTS, SETTLEMENTS & PAYOUTS
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  cashfree_order_id TEXT NOT NULL,
  cashfree_payment_id TEXT,
  payment_method TEXT,
  payment_status payment_status DEFAULT 'pending',
  currency TEXT DEFAULT 'INR',
  amount NUMERIC(10,2) NOT NULL,
  split_details JSONB,
  raw_webhook_payload JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS settlements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id),
  store_id UUID NOT NULL REFERENCES stores(id),
  seller_id UUID NOT NULL REFERENCES sellers(id),
  cashfree_vendor_id TEXT NOT NULL,
  gross_amount NUMERIC(10,2) NOT NULL,
  platform_fee NUMERIC(10,2) NOT NULL,
  gst_deduction NUMERIC(10,2) DEFAULT 0,
  net_settlement_amount NUMERIC(10,2) NOT NULL,
  settlement_status settlement_status DEFAULT 'pending',
  settlement_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payouts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES sellers(id),
  cashfree_transfer_id TEXT,
  amount NUMERIC(10,2) NOT NULL,
  currency TEXT DEFAULT 'INR',
  status TEXT DEFAULT 'pending',
  initiated_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- 9. RETURNS, REFUNDS & DISPUTES
CREATE TABLE IF NOT EXISTS return_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id),
  order_item_id UUID NOT NULL REFERENCES order_items(id),
  customer_id UUID NOT NULL REFERENCES profiles(id),
  store_id UUID NOT NULL REFERENCES stores(id),
  reason return_reason NOT NULL,
  notes TEXT,
  evidence_urls TEXT[],
  status return_status DEFAULT 'pending',
  seller_response TEXT,
  tracking_number TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS refunds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id),
  payment_id UUID NOT NULL REFERENCES payments(id),
  store_id UUID NOT NULL REFERENCES stores(id),
  return_request_id UUID REFERENCES return_requests(id),
  amount NUMERIC(10,2) NOT NULL,
  refund_reason TEXT NOT NULL,
  cashfree_refund_id TEXT,
  status TEXT DEFAULT 'initiated',
  reversed_seller_amount NUMERIC(10,2) NOT NULL,
  reversed_platform_commission NUMERIC(10,2) NOT NULL,
  recovery_record_created BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS disputes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  return_request_id UUID REFERENCES return_requests(id),
  order_id UUID NOT NULL REFERENCES orders(id),
  raised_by TEXT NOT NULL, -- 'customer' or 'seller'
  admin_notes TEXT,
  resolution TEXT,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. REVIEWS & MEDIA
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  store_id UUID NOT NULL REFERENCES stores(id),
  customer_id UUID NOT NULL REFERENCES profiles(id),
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  comment TEXT NOT NULL,
  is_verified_purchase BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS review_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  media_url TEXT NOT NULL,
  media_type TEXT DEFAULT 'image',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. SOCIAL, REELS & CUSTOMISATIONS
CREATE TABLE IF NOT EXISTS wishlists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(customer_id, product_id)
);

CREATE TABLE IF NOT EXISTS follows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(customer_id, store_id)
);

CREATE TABLE IF NOT EXISTS reels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  duration_seconds INT DEFAULT 30,
  product_ids TEXT[],
  view_count INT DEFAULT 0,
  like_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customisation_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id),
  customer_id UUID NOT NULL REFERENCES profiles(id),
  store_id UUID NOT NULL REFERENCES stores(id),
  details TEXT NOT NULL,
  reference_images TEXT[],
  budget_max NUMERIC(10,2),
  status TEXT DEFAULT 'pending',
  seller_quote NUMERIC(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id UUID NOT NULL REFERENCES profiles(id),
  recipient_id UUID NOT NULL REFERENCES profiles(id),
  store_id UUID REFERENCES stores(id),
  order_id UUID REFERENCES orders(id),
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_flags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entity_type TEXT NOT NULL, -- 'product', 'seller', 'review', 'store'
  entity_id UUID NOT NULL,
  reason TEXT NOT NULL,
  severity TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'open',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE sellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE settlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE return_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE review_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE reels ENABLE ROW LEVEL SECURITY;
ALTER TABLE customisation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_flags ENABLE ROW LEVEL SECURITY;

-- Public read access policies for catalog
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (status = 'published');
CREATE POLICY "Public read product_media" ON product_media FOR SELECT USING (true);
CREATE POLICY "Public read stores" ON stores FOR SELECT USING (true);
CREATE POLICY "Public read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Public read review_media" ON review_media FOR SELECT USING (true);
CREATE POLICY "Public read reels" ON reels FOR SELECT USING (true);

-- Customer access policies
CREATE POLICY "Users read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users access own addresses" ON addresses FOR ALL USING (auth.uid() = profile_id);
CREATE POLICY "Users manage own carts" ON carts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own wishlists" ON wishlists FOR ALL USING (auth.uid() = customer_id);
CREATE POLICY "Users manage own follows" ON follows FOR ALL USING (auth.uid() = customer_id);
CREATE POLICY "Users view own orders" ON orders FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Users view own order items" ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.customer_id = auth.uid())
);

-- Seller access policies
CREATE POLICY "Sellers manage own store" ON stores FOR ALL USING (auth.uid() = seller_id);
CREATE POLICY "Sellers manage own products" ON products FOR ALL USING (
  EXISTS (SELECT 1 FROM stores WHERE stores.id = products.store_id AND stores.seller_id = auth.uid())
);
CREATE POLICY "Sellers view own order items" ON order_items FOR SELECT USING (auth.uid() = seller_id);
CREATE POLICY "Sellers view own settlements" ON settlements FOR SELECT USING (auth.uid() = seller_id);
CREATE POLICY "Sellers view own payouts" ON payouts FOR SELECT USING (auth.uid() = seller_id);

-- ==============================================================================
-- 13. REALISTIC SEED DATA (6 Categories, 4 Master Artisans, 20 Products)
-- ==============================================================================

-- 6 Craft Categories
INSERT INTO categories (id, name, slug, description, image_url, icon_name, sort_order) VALUES
('11111111-1111-1111-1111-111111111101', 'Handloom & Textiles', 'textiles', 'Organic hand-spun cotton, Chanderi, Banarasi and natural-dyed block prints', 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80', 'Shirt', 1),
('11111111-1111-1111-1111-111111111102', 'Terracotta & Clayware', 'pottery', 'Earthy unglazed cookware, terracotta vases and Jaipur blue pottery', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80', 'Flower2', 2),
('11111111-1111-1111-1111-111111111103', 'Dhokra & Brass Craft', 'brass-metal', 'Ancient 4,000-year lost-wax cast bell metal and engraved brass lamps', 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80', 'Hammer', 3),
('11111111-1111-1111-1111-111111111104', 'Woodcraft & Bamboo', 'wood-cane', 'Hand-carved Saharanpur shisham wood and Assam woven golden bamboo', 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80', 'Boxes', 4),
('11111111-1111-1111-1111-111111111105', 'Madhubani & Folk Art', 'paintings', 'Intricate hand-painted Mithila folk art using natural pigments and twigs', 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80', 'Palette', 5),
('11111111-1111-1111-1111-111111111106', 'Tribal & Silver Filigree', 'jewellery', 'Cuttack Tarakasi silver filigree and oxidized tribal brass adornments', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80', 'Sparkles', 6)
ON CONFLICT (id) DO NOTHING;

-- 4 Master Artisan Profiles & Sellers
-- Seller 1: Ismail Khatri (Ajrakh Master, Kutch)
INSERT INTO profiles (id, email, phone, full_name, role) VALUES
('22222222-2222-2222-2222-222222222201', 'ismail@kutchajrakh.in', '+919825012341', 'Ismail Mohammad Khatri', 'seller'),
('22222222-2222-2222-2222-222222222202', 'sunita@mithilaheritage.in', '+919811023452', 'Sunita Devi Jha', 'seller'),
('22222222-2222-2222-2222-222222222203', 'shankar@bastardhokra.in', '+919425034563', 'Shankar Baghel', 'seller'),
('22222222-2222-2222-2222-222222222204', 'ramesh@jaipurpottery.in', '+919829045674', 'Rameshwar Prajapat', 'seller')
ON CONFLICT (id) DO NOTHING;

INSERT INTO sellers (id, brand_name, business_type, contact_email, contact_phone, years_active, cashfree_vendor_id, kyc_status, commission_rate, verified_at) VALUES
('22222222-2222-2222-2222-222222222201', 'Ajrakhpur Heritage', 'Heritage Collective', 'ismail@kutchajrakh.in', '+919825012341', 28, 'CF_VENDOR_AJRAKH_01', 'verified', 10.00, NOW()),
('22222222-2222-2222-2222-222222222202', 'Mithila Smriti', 'Women Self-Help Group', 'sunita@mithilaheritage.in', '+919811023452', 16, 'CF_VENDOR_MITHILA_02', 'verified', 10.00, NOW()),
('22222222-2222-2222-2222-222222222203', 'Dhokra Shilp Bastar', 'Tribal Artisan Guild', 'shankar@bastardhokra.in', '+919425034563', 22, 'CF_VENDOR_DHOKRA_03', 'verified', 10.00, NOW()),
('22222222-2222-2222-2222-222222222204', 'Neel Clay Jaipur', 'Family Atelier', 'ramesh@jaipurpottery.in', '+919829045674', 19, 'CF_VENDOR_JAIPUR_04', 'verified', 10.00, NOW())
ON CONFLICT (id) DO NOTHING;

INSERT INTO stores (id, seller_id, store_name, slug, tagline, brand_story, logo_url, banner_url, city, state, craft_tradition, rating, total_reviews, is_featured) VALUES
('33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', 'Ajrakhpur Heritage', 'ajrakhpur-heritage', '16-step natural indigo & madder block printing from the Thar desert', 'We are 9th generation block printers in Ajrakhpur, Kutch. Every motif is stamped by carved teak wood blocks using wild indigo, pomegranate peels, and tamarind seed pastes, washed in river water.', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80', 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=80', 'Ajrakhpur', 'Gujarat', 'Ajrakh Block Print', 4.95, 128, true),
('33333333-3333-3333-3333-333333333302', '22222222-2222-2222-2222-222222222202', 'Mithila Smriti', 'mithila-smriti', 'Hand-painted folklore on handmade cow-dung washed paper & tussar silk', 'Initiated by National Award-winning artisan Sunita Devi Jha, our collective brings together 40 women artists from Madhubani, preserving sacred Kohbar and Kachni painting rituals.', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80', 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80', 'Jitwarpur', 'Bihar', 'Madhubani Painting', 4.90, 94, true),
('33333333-3333-3333-3333-333333333303', '22222222-2222-2222-2222-222222222203', 'Dhokra Shilp Bastar', 'dhokra-shilp-bastar', '4000-year Harappan lost-wax bell metal casting by Bastar tribal smiths', 'We create unique, one-of-a-kind bell metal artifacts using bees wax strings, riverbed clay, and furnace cast brass scrap. No two pieces share the exact mold.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=1200&q=80', 'Kondagaon', 'Chhattisgarh', 'Dhokra Lost-Wax Casting', 4.88, 72, true),
('33333333-3333-3333-3333-333333333304', '22222222-2222-2222-2222-222222222204', 'Neel Clay Jaipur', 'neel-clay-jaipur', 'Quartz powder & Egyptian paste lead-free Blue Pottery', 'Crafted without clay using quartz stone, Multani mitti, glass powder and copper oxide pigments. Fired in traditional wood kilns to achieve the iconic turquoise and cobalt glaze.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80', 'Kot Jewar', 'Rajasthan', 'Jaipur Blue Pottery', 4.92, 110, true)
ON CONFLICT (id) DO NOTHING;

-- 20 Realistic Artisanal Products Seed
INSERT INTO products (id, store_id, category_id, title, slug, description, craft_technique, material, dimensions, weight_grams, origin_region, price, compare_at_price, is_customisable, lead_time_days, status, rating, review_count) VALUES
('44444444-4444-4444-4444-444444444401', '33333333-3333-3333-3333-333333333301', '11111111-1111-1111-1111-111111111101', 'Handloom Modal Silk Ajrakh Saree', 'handloom-modal-silk-ajrakh-saree', 'Masterfully hand-printed modal silk saree dyed with real indigo and fermented iron rust. Featuring historic 16-stage resist block printing with symmetrical geometric star patterns.', '16-Stage Ajrakh Hand-Block Print', '100% Organic Modal Silk', '6.5 meters with blouse piece', 550, 'Ajrakhpur, Kutch', 4850, 5600, false, 2, 'published', 4.9, 38),
('44444444-4444-4444-4444-444444444402', '33333333-3333-3333-3333-333333333301', '11111111-1111-1111-1111-111111111101', 'Pure Mashru Silk Ajrakh Dupatta', 'pure-mashru-silk-ajrakh-dupatta', 'Authentic Mashru weave with lustrous silk exterior and gentle cotton lining against skin. Dyed in wild madder red and natural indigo.', 'Mashru Handloom Weaving & Block Print', 'Mashru (Silk-Cotton blend)', '2.5 meters x 36 inches', 280, 'Kutch, Gujarat', 2400, 2900, false, 2, 'published', 5.0, 24),
('44444444-4444-4444-4444-444444444403', '33333333-3333-3333-3333-333333333301', '11111111-1111-1111-1111-111111111101', 'Wild Turmeric Kutch Kurta Fabric', 'wild-turmeric-kutch-kurta-fabric', 'Breathable hand-spun desert cotton printed with hand-carved teak stamps using wild turmeric root extract and tamarind gum.', 'Teak Block Relief Stamping', '100% Desi Organic Cotton', '2.5 meters uncut yardage', 320, 'Kutch, Gujarat', 1650, 1950, true, 3, 'published', 4.8, 17),
('44444444-4444-4444-4444-444444444404', '33333333-3333-3333-3333-333333333301', '11111111-1111-1111-1111-111111111101', 'Indigo Gudri Quilted Artisan Jacket', 'indigo-gudri-quilted-artisan-jacket', 'Reversible lightweight quilted cotton jacket made with layered Ajrakh textiles and dense kantha/gudri running stitch embroidery.', 'Kantha Gudri Hand Stitching', 'Handloom Cotton, Natural Dyes', 'Size M / L / XL available', 480, 'Ajrakhpur, Kutch', 3900, 4500, true, 5, 'published', 4.9, 19),
('44444444-4444-4444-4444-444444444405', '33333333-3333-3333-3333-333333333301', '11111111-1111-1111-1111-111111111101', 'Dabu Mud-Resist Cotton Bedspread', 'dabu-mud-resist-cotton-bedspread', 'King size handmade bedsheet made using the ancient mud-resist Dabu technique, dried under the desert winter sun and washed in fresh water pools.', 'Dabu Mud-Resist Printing', 'Heavyweight 20s Cotton Weave', '108 x 108 inches', 1200, 'Kutch, Gujarat', 3200, 3800, false, 3, 'published', 4.8, 14),

('44444444-4444-4444-4444-444444444406', '33333333-3333-3333-3333-333333333302', '11111111-1111-1111-1111-111111111105', 'Tree of Life Madhubani Painting', 'tree-of-life-madhubani-painting', 'Authentic Mithila Bharni style painting on handmade cotton-rag paper treated with cow-dung wash. Painted using bamboo nibs and natural charcoal ink.', 'Bharni Style Mithila Folk Art', 'Handmade Rag Paper, Mineral Pigments', '22 x 30 inches (Unframed)', 180, 'Jitwarpur, Bihar', 3500, 4200, true, 4, 'published', 5.0, 42),
('44444444-4444-4444-4444-444444444407', '33333333-3333-3333-3333-333333333302', '11111111-1111-1111-1111-111111111105', 'Kohbar Sacred Nuptial Folk Canvas', 'kohbar-sacred-nuptial-folk-canvas', 'Traditional nuptial painting depicting the divine union with lotus pond, bamboo grove, and celestial birds, framed in treated reclaimed teak wood.', 'Kachni Line Technique', 'Ahinsa Silk Canvas & Natural Inks', '36 x 24 inches framed', 1800, 'Madhubani, Bihar', 6200, 7500, true, 7, 'published', 4.9, 11),
('44444444-4444-4444-4444-444444444408', '33333333-3333-3333-3333-333333333302', '11111111-1111-1111-1111-111111111101', 'Hand-Painted Madhubani Tussar Stole', 'hand-painted-madhubani-tussar-stole', 'Pure Bhagalpuri wild tussar silk stole with peacock and lotus motifs hand-painted along both borders by artisan Sunita Devi.', 'Fine Pen Nib Hand Painting', '100% Wild Tussar Silk', '2 meters x 28 inches', 210, 'Jitwarpur, Bihar', 2800, 3400, false, 3, 'published', 4.9, 29),
('44444444-4444-4444-4444-444444444409', '33333333-3333-3333-3333-333333333302', '11111111-1111-1111-1111-111111111105', 'Surya Mithila Celestial Wall Art', 'surya-mithila-celestial-wall-art', 'Radiant depiction of Lord Surya radiating life forces, rendered in high contrast Kachni black hatching and warm marigold yellow ink.', 'Kachni Fine-Line Hatching', 'Archival Handmade Paper', '16 x 16 inches', 120, 'Madhubani, Bihar', 2100, 2500, false, 2, 'published', 4.7, 16),
('44444444-4444-4444-4444-444444444410', '33333333-3333-3333-3333-333333333302', '11111111-1111-1111-1111-111111111102', 'Madhubani Terracotta Kulhad Set', 'madhubani-terracotta-kulhad-set', 'Set of 6 unglazed terracotta chai cups adorned with fish and leaf emblems hand-painted by women artisans using food-safe earth colours.', 'Potter Wheel & Earth Mineral Paint', 'Natural Riverbed Clay', '150ml capacity per cup', 700, 'Madhubani, Bihar', 1450, 1800, false, 2, 'published', 4.8, 33),

('44444444-4444-4444-4444-444444444411', '33333333-3333-3333-3333-333333333303', '11111111-1111-1111-1111-111111111103', 'Bastar Tribal Flute Player Dhokra', 'bastar-tribal-flute-player-dhokra', 'Hand-cast lost-wax bell metal figurine capturing a serene Bastar musician. Beeswax strings rolled individually to produce organic surface textures.', '4000-Yr Lost Wax Bell Metal Cast', 'Recycled Brass & Bell Metal Alloy', '8 x 4 x 3 inches', 680, 'Bastar, Chhattisgarh', 2600, 3100, false, 2, 'published', 4.9, 21),
('44444444-4444-4444-4444-444444444412', '33333333-3333-3333-3333-333333333303', '11111111-1111-1111-1111-111111111103', 'Harappan Sacred Bull Sculpture', 'harappan-sacred-bull-sculpture', 'Heirloom brass sculpture inspired by Mohenjo-Daro horned bulls, crafted with ornate ceremonial forehead garlands in antique patina.', 'Cire Perdue (Lost-Wax)', 'Heavyweight Brass Alloy', '10 x 7 x 5 inches', 1650, 'Kondagaon, Chhattisgarh', 4200, 4900, false, 4, 'published', 5.0, 18),
('44444444-4444-4444-4444-444444444413', '33333333-3333-3333-3333-333333333303', '11111111-1111-1111-1111-111111111103', 'Dhokra Peacock Oil Diya Lamp', 'dhokra-peacock-oil-diya-lamp', 'Ornate brass peacock oil lamp with 5 deep oil wells and a feather tail array cast from beeswax coils. Creates ambient festive illumination.', 'Lost Wax Hand Moulding', 'Brass Alloy', '9 x 6 x 6 inches', 920, 'Bastar, Chhattisgarh', 1850, 2200, false, 2, 'published', 4.8, 27),
('44444444-4444-4444-4444-444444444414', '33333333-3333-3333-3333-333333333303', '11111111-1111-1111-1111-111111111103', 'Ghadwa Tribal Horse Rider Figurine', 'ghadwa-tribal-horse-rider-figurine', 'Dynamic tribal ceremonial horse and warrior icon, symbolizing valor and protection across Bastar hamlets.', 'Traditional Ghadwa Casting', 'Bell Metal & Brass Scrap', '11 x 8 x 4 inches', 1300, 'Kondagaon, Chhattisgarh', 3100, 3600, false, 3, 'published', 4.9, 15),
('44444444-4444-4444-4444-444444444415', '33333333-3333-3333-3333-333333333303', '11111111-1111-1111-1111-111111111103', 'Tribal Radiant Sun Wall Medallion', 'tribal-radiant-sun-wall-medallion', 'Circular hanging brass medallion with rays shaped like geometric grain ears. Finished with a natural oil seal that resists tarnishing.', 'Lost-Wax Bell Metal Relief', 'Cast Bell Metal', '12 inches diameter', 1150, 'Bastar, Chhattisgarh', 2950, 3500, true, 3, 'published', 4.7, 12),

('44444444-4444-4444-4444-444444444416', '33333333-3333-3333-3333-333333333304', '11111111-1111-1111-1111-111111111102', 'Jaipur Blue Pottery Floral Vase', 'jaipur-blue-pottery-floral-vase', 'Traditional 10-inch vase crafted without clay using crushed quartz, glass, and Fuller earth. Hand-painted with cobalt blue arabesque vine motifs.', 'Hand Molded & Brush Painted', 'Quartz stone, Natural Resin, Glaze', '10 x 5 inches', 950, 'Kot Jewar, Rajasthan', 1950, 2400, false, 2, 'published', 4.9, 41),
('44444444-4444-4444-4444-444444444417', '33333333-3333-3333-3333-333333333304', '11111111-1111-1111-1111-111111111102', 'Royal Mughal Blue Dinner Plates', 'royal-mughal-blue-dinner-plates', 'Set of 2 lead-free dinner plates featuring turquoise borders and Persian-inspired palmette florets. Hand-glazed and fired at 850°C.', 'Kiln-Fired Quartz Glaze', 'Lead-Free Ceramic Glass Composition', '10.5 inches diameter', 1400, 'Kot Jewar, Rajasthan', 2200, 2600, false, 3, 'published', 4.8, 30),
('44444444-4444-4444-4444-444444444418', '33333333-3333-3333-3333-333333333304', '11111111-1111-1111-1111-111111111102', 'Blue Pottery Bath Dispenser Set', 'blue-pottery-bath-dispenser-set', 'Elegant 2-piece bathroom accessory set including liquid soap dispenser with brass pump and rinse tumbler, adorned in indigo jaal work.', 'Wheel-Turned Quartz Paste', 'Glazed Ceramic, Brass Pump', 'Dispenser: 7 in, Tumbler: 4.5 in', 650, 'Kot Jewar, Rajasthan', 1250, 1500, false, 2, 'published', 4.9, 22),
('44444444-4444-4444-4444-444444444419', '33333333-3333-3333-3333-333333333304', '11111111-1111-1111-1111-111111111102', 'Turquoise Cobalt Wall Hanging Plate', 'turquoise-cobalt-wall-hanging-plate', 'Large 12-inch statement wall plate fitted with rear brass hook. Hand-drawn concentric lotus mandala painted with squirrel hair brushes.', 'Mandala Brushwork & Kiln Firing', 'Quartz, Multani Mitti, Glaze', '12 inches diameter', 1100, 'Kot Jewar, Rajasthan', 2800, 3300, false, 3, 'published', 5.0, 19),
('44444444-4444-4444-4444-444444444420', '33333333-3333-3333-3333-333333333304', '11111111-1111-1111-1111-111111111102', 'Hand-Glazed Blue Pottery Planter', 'hand-glazed-blue-pottery-planter', 'Stunning tabletop succulent planter with drainage hole. Features Persian botanical sprays in vivid turquoise and copper green oxides.', 'Low-Fire Kiln Crafting', 'Quartz Composition & Glaze', '6.5 x 6.5 inches', 780, 'Kot Jewar, Rajasthan', 1600, 1950, false, 2, 'published', 4.8, 26)
ON CONFLICT (id) DO NOTHING;

-- Product Media
INSERT INTO product_media (product_id, media_url, is_thumbnail, sort_order) VALUES
('44444444-4444-4444-4444-444444444401', 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444402', 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444403', 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444404', 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444405', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80', true, 1),

('44444444-4444-4444-4444-444444444406', 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444407', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444408', 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444409', 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444410', 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80', true, 1),

('44444444-4444-4444-4444-444444444411', 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444412', 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444413', 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444414', 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444415', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80', true, 1),

('44444444-4444-4444-4444-444444444416', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444417', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444418', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444419', 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1000&q=80', true, 1),
('44444444-4444-4444-4444-444444444420', 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80', true, 1)
ON CONFLICT (id) DO NOTHING;

-- Inventory Setup
INSERT INTO inventory (product_id, sku, stock_quantity, low_stock_threshold, is_in_stock) VALUES
('44444444-4444-4444-4444-444444444401', 'AJR-SAREE-01', 8, 2, true),
('44444444-4444-4444-4444-444444444402', 'AJR-DUPAT-02', 12, 3, true),
('44444444-4444-4444-4444-444444444403', 'AJR-FABRIC-03', 25, 5, true),
('44444444-4444-4444-4444-444444444404', 'AJR-JACKET-04', 6, 2, true),
('44444444-4444-4444-4444-444444444405', 'AJR-BEDSP-05', 10, 2, true),

('44444444-4444-4444-4444-444444444406', 'MTH-TOL-06', 5, 1, true),
('44444444-4444-4444-4444-444444444407', 'MTH-KOHBAR-07', 3, 1, true),
('44444444-4444-4444-4444-444444444408', 'MTH-STOLE-08', 14, 3, true),
('44444444-4444-4444-4444-444444444409', 'MTH-SURYA-09', 7, 2, true),
('44444444-4444-4444-4444-444444444410', 'MTH-KULHAD-10', 30, 6, true),

('44444444-4444-4444-4444-444444444411', 'DHK-FLUTE-11', 10, 2, true),
('44444444-4444-4444-4444-444444444412', 'DHK-BULL-12', 4, 1, true),
('44444444-4444-4444-4444-444444444413', 'DHK-DIYA-13', 15, 3, true),
('44444444-4444-4444-4444-444444444414', 'DHK-HORSE-14', 6, 2, true),
('44444444-4444-4444-4444-444444444415', 'DHK-SUN-15', 8, 2, true),

('44444444-4444-4444-4444-444444444416', 'JPR-VASE-16', 12, 3, true),
('44444444-4444-4444-4444-444444444417', 'JPR-PLATE-17', 16, 4, true),
('44444444-4444-4444-4444-444444444418', 'JPR-DISP-18', 20, 5, true),
('44444444-4444-4444-4444-444444444419', 'JPR-WPLATE-19', 7, 2, true),
('44444444-4444-4444-4444-444444444420', 'JPR-PLANT-20', 14, 3, true)
ON CONFLICT (product_id) DO NOTHING;
