-- =============================================================
-- Ronsho Nigerian Fashion Marketplace — Supabase Schema
-- =============================================================
-- Run this in Supabase SQL Editor or via Supabase CLI migration
-- =============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================
-- ENUMS
-- =============================================================

CREATE TYPE product_category AS ENUM ('men', 'women', 'kids', 'couple', 'corporate', 'discounted', 'new');
CREATE TYPE product_tag AS ENUM ('New', 'Sale', 'Top Rated', 'Featured');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled');
CREATE TYPE package_name AS ENUM ('Basic', 'Premium', 'Luxury');
CREATE TYPE gender_type AS ENUM ('men', 'women', 'unisex');
CREATE TYPE user_role AS ENUM ('buyer', 'tailor', 'admin');

-- =============================================================
-- USERS (extends Supabase auth.users)
-- =============================================================

CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  role user_role DEFAULT 'buyer',
  location TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- VENDORS (Tailors who become vendors)
-- =============================================================

CREATE TABLE vendors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  shop_name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  banner_url TEXT,
  specialties TEXT[] DEFAULT '{}',
  languages TEXT[] DEFAULT '{"English"}',
  location TEXT NOT NULL,
  city TEXT,
  state TEXT,
  verified BOOLEAN DEFAULT FALSE,
  featured BOOLEAN DEFAULT FALSE,
  rating NUMERIC(3,2) DEFAULT 0.0,
  review_count INTEGER DEFAULT 0,
  orders_completed INTEGER DEFAULT 0,
  response_time TEXT DEFAULT '< 24 hours',
  delivery_days_range TEXT DEFAULT '7-14 days',
  member_since TEXT,
  price_from INTEGER, -- in Naira (kobo as integer or plain Naira)
  portfolio_images TEXT[] DEFAULT '{}',
  social_instagram TEXT,
  social_twitter TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- PACKAGES (for tailors)
-- =============================================================

CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE NOT NULL,
  name package_name NOT NULL,
  price INTEGER NOT NULL, -- in Naira
  delivery_days INTEGER NOT NULL,
  features TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- PRODUCTS (Ready-made items)
-- =============================================================

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL, -- in Naira
  original_price INTEGER, -- for showing discount
  images TEXT[] DEFAULT '{}',
  category product_category NOT NULL,
  style TEXT,
  fabric TEXT,
  colors TEXT[] DEFAULT '{}', -- hex codes
  tags product_tag[] DEFAULT '{}',
  rating NUMERIC(3,2) DEFAULT 0.0,
  review_count INTEGER DEFAULT 0,
  delivery_days TEXT DEFAULT '7-10 days',
  stock_quantity INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- FABRICS
-- =============================================================

CREATE TABLE fabrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  material TEXT NOT NULL,
  price_per_yard INTEGER NOT NULL, -- in Naira
  colors TEXT[] DEFAULT '{}',
  images TEXT[] DEFAULT '{}',
  gender gender_type DEFAULT 'unisex',
  occasions TEXT[] DEFAULT '{}',
  in_stock BOOLEAN DEFAULT TRUE,
  stock_yards NUMERIC(10,2) DEFAULT 0,
  tags TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- REVIEWS
-- =============================================================

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reviewer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  booking_id UUID, -- will reference bookings
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  images TEXT[] DEFAULT '{}',
  helpful_count INTEGER DEFAULT 0,
  is_verified_purchase BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  -- At least one of vendor_id or product_id must be set
  CONSTRAINT review_target_check CHECK (vendor_id IS NOT NULL OR product_id IS NOT NULL)
);

-- =============================================================
-- BOOKINGS
-- =============================================================

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  vendor_id UUID REFERENCES vendors(id) ON DELETE SET NULL,
  package_id UUID REFERENCES packages(id) ON DELETE SET NULL,
  style TEXT NOT NULL,
  fabric_preference TEXT,
  delivery_date DATE NOT NULL,
  notes TEXT,
  status booking_status DEFAULT 'pending',
  total_amount INTEGER NOT NULL, -- in Naira
  payment_status TEXT DEFAULT 'unpaid', -- unpaid | paid | refunded
  payment_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add foreign key from reviews to bookings now that bookings table exists
ALTER TABLE reviews
  ADD CONSTRAINT fk_reviews_booking
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL;

-- =============================================================
-- CART
-- =============================================================

CREATE TABLE cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- =============================================================
-- WISHLIST
-- =============================================================

CREATE TABLE wishlist_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  fabric_id UUID REFERENCES fabrics(id) ON DELETE CASCADE,
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT wishlist_item_target_check CHECK (
    product_id IS NOT NULL OR fabric_id IS NOT NULL OR vendor_id IS NOT NULL
  )
);

-- =============================================================
-- MESSAGES (between buyers and tailors)
-- =============================================================

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  vendor_id UUID REFERENCES vendors(id) ON DELETE SET NULL,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  last_message_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  attachments TEXT[] DEFAULT '{}',
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- NOTIFICATIONS
-- =============================================================

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'booking_update' | 'message' | 'review' | 'promo'
  title TEXT NOT NULL,
  body TEXT,
  data JSONB DEFAULT '{}',
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- INDEXES
-- =============================================================

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_vendor ON products(vendor_id);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_rating ON products(rating DESC);
CREATE INDEX idx_vendors_location ON vendors(location);
CREATE INDEX idx_vendors_rating ON vendors(rating DESC);
CREATE INDEX idx_fabrics_material ON fabrics(material);
CREATE INDEX idx_fabrics_vendor ON fabrics(vendor_id);
CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_vendor ON bookings(vendor_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_reviews_vendor ON reviews(vendor_id);
CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_notifications_user ON notifications(user_id, read_at);

-- Full text search indexes
CREATE INDEX idx_products_fts ON products USING GIN(
  to_tsvector('english', name || ' ' || COALESCE(style, '') || ' ' || COALESCE(fabric, ''))
);

CREATE INDEX idx_vendors_fts ON vendors USING GIN(
  to_tsvector('english', shop_name || ' ' || COALESCE(description, '') || ' ' || location)
);

-- =============================================================
-- TRIGGERS — auto-update updated_at
-- =============================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_vendors_updated_at
  BEFORE UPDATE ON vendors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_fabrics_updated_at
  BEFORE UPDATE ON fabrics
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================
-- TRIGGER — auto-create profile on user signup
-- =============================================================

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =============================================================
-- TRIGGER — update vendor rating when a review is added/updated
-- =============================================================

CREATE OR REPLACE FUNCTION update_vendor_rating()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.vendor_id IS NOT NULL THEN
    UPDATE vendors
    SET
      rating = (
        SELECT ROUND(AVG(rating)::NUMERIC, 2)
        FROM reviews
        WHERE vendor_id = NEW.vendor_id
      ),
      review_count = (
        SELECT COUNT(*)
        FROM reviews
        WHERE vendor_id = NEW.vendor_id
      )
    WHERE id = NEW.vendor_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_vendor_rating
  AFTER INSERT OR UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_vendor_rating();

-- =============================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE fabrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- PROFILES — users can read all profiles, only update their own
CREATE POLICY "profiles_select_all" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "profiles_update_own" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- VENDORS — public read, vendor owner can update
CREATE POLICY "vendors_select_all" ON vendors
  FOR SELECT USING (is_active = true);

CREATE POLICY "vendors_insert_own" ON vendors
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "vendors_update_own" ON vendors
  FOR UPDATE USING (auth.uid() = user_id);

-- PACKAGES — public read
CREATE POLICY "packages_select_all" ON packages
  FOR SELECT USING (is_active = true);

CREATE POLICY "packages_vendor_manage" ON packages
  FOR ALL USING (
    EXISTS (SELECT 1 FROM vendors WHERE id = packages.vendor_id AND user_id = auth.uid())
  );

-- PRODUCTS — public read, vendor can manage their own
CREATE POLICY "products_select_all" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "products_vendor_manage" ON products
  FOR ALL USING (
    EXISTS (SELECT 1 FROM vendors WHERE id = products.vendor_id AND user_id = auth.uid())
  );

-- FABRICS — public read, vendor can manage
CREATE POLICY "fabrics_select_all" ON fabrics
  FOR SELECT USING (is_active = true);

CREATE POLICY "fabrics_vendor_manage" ON fabrics
  FOR ALL USING (
    EXISTS (SELECT 1 FROM vendors WHERE id = fabrics.vendor_id AND user_id = auth.uid())
  );

-- REVIEWS — public read, authenticated users can create
CREATE POLICY "reviews_select_all" ON reviews
  FOR SELECT USING (true);

CREATE POLICY "reviews_insert_auth" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

CREATE POLICY "reviews_update_own" ON reviews
  FOR UPDATE USING (auth.uid() = reviewer_id);

-- BOOKINGS — users can see their own, vendors can see bookings for their shop
CREATE POLICY "bookings_select_own" ON bookings
  FOR SELECT USING (
    auth.uid() = user_id
    OR EXISTS (SELECT 1 FROM vendors WHERE id = bookings.vendor_id AND user_id = auth.uid())
  );

CREATE POLICY "bookings_insert_auth" ON bookings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "bookings_update_own" ON bookings
  FOR UPDATE USING (auth.uid() = user_id);

-- CART — users can manage their own cart
CREATE POLICY "cart_own" ON cart_items
  FOR ALL USING (auth.uid() = user_id);

-- WISHLIST — users can manage their own wishlist
CREATE POLICY "wishlist_own" ON wishlist_items
  FOR ALL USING (auth.uid() = user_id);

-- CONVERSATIONS — participants can view
CREATE POLICY "conversations_select_participants" ON conversations
  FOR SELECT USING (
    auth.uid() = buyer_id
    OR EXISTS (SELECT 1 FROM vendors WHERE id = conversations.vendor_id AND user_id = auth.uid())
  );

-- MESSAGES — conversation participants can view and send
CREATE POLICY "messages_select_participants" ON messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM conversations c
      WHERE c.id = messages.conversation_id
      AND (
        c.buyer_id = auth.uid()
        OR EXISTS (SELECT 1 FROM vendors v WHERE v.id = c.vendor_id AND v.user_id = auth.uid())
      )
    )
  );

CREATE POLICY "messages_insert_participants" ON messages
  FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- NOTIFICATIONS — users can see their own
CREATE POLICY "notifications_own" ON notifications
  FOR ALL USING (auth.uid() = user_id);

-- =============================================================
-- STORAGE BUCKETS (run via Supabase dashboard or CLI)
-- =============================================================
-- Run these separately in the Supabase dashboard Storage section:
--
-- INSERT INTO storage.buckets (id, name, public) VALUES
--   ('product-images', 'product-images', true),
--   ('portfolio-images', 'portfolio-images', true),
--   ('fabric-images', 'fabric-images', true),
--   ('avatars', 'avatars', true),
--   ('vendor-logos', 'vendor-logos', true);

-- =============================================================
-- SAMPLE DATA (optional seed)
-- =============================================================
-- Uncomment to seed initial data for development

/*
INSERT INTO vendors (
  id, user_id, shop_name, slug, description, location, city, state,
  verified, featured, rating, review_count, orders_completed,
  response_time, delivery_days_range, price_from, member_since, specialties
) VALUES
  (
    '11111111-1111-1111-1111-111111111111',
    NULL, -- replace with actual user UUID in dev
    'Ade Couture',
    'ade-couture',
    'Expert tailor with over 15 years of experience specializing in traditional Yoruba attire',
    'Lagos, Nigeria', 'Lagos', 'Lagos State',
    true, true, 4.9, 312, 847,
    '< 1 hour', '7-14 days', 25000, '2019',
    ARRAY['Agbada', 'Senator', 'Kaftan', 'Aso-ebi', 'Bridal']
  );
*/
