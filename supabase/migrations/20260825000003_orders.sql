-- =============================================================
-- Ready-made orders (cart checkout) + Paystack escrow
--
-- `bookings` covers bespoke tailoring: one vendor, one package,
-- a style and a delivery date. A cart order is a different shape —
-- many products, possibly many vendors — so it gets its own tables.
-- =============================================================

DO $$ BEGIN
  CREATE TYPE order_status AS ENUM ('pending', 'paid', 'in_progress', 'shipped', 'delivered', 'cancelled', 'refunded');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE escrow_status AS ENUM ('none', 'held', 'released', 'refunded');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ORDERS
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT UNIQUE NOT NULL,
  -- Guest checkout is supported, so user_id is nullable.
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  delivery_method TEXT NOT NULL,
  delivery_fee INTEGER NOT NULL DEFAULT 0 CHECK (delivery_fee >= 0),
  subtotal INTEGER NOT NULL CHECK (subtotal >= 0),
  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
  payment_method TEXT NOT NULL,
  payment_provider TEXT NOT NULL DEFAULT 'paystack',
  payment_reference TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  status order_status NOT NULL DEFAULT 'pending',
  escrow_status escrow_status NOT NULL DEFAULT 'none',
  paid_at TIMESTAMPTZ,
  escrow_released_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ORDER ITEMS — name/image/price are snapshotted so an order still reads
-- correctly after a vendor edits or delists the product.
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  vendor_id UUID REFERENCES vendors(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  image_url TEXT,
  unit_price INTEGER NOT NULL CHECK (unit_price >= 0),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  line_total INTEGER NOT NULL CHECK (line_total >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items(product_id);
CREATE INDEX IF NOT EXISTS idx_order_items_vendor ON order_items(vendor_id);

DROP TRIGGER IF EXISTS trg_orders_updated_at ON orders;
CREATE TRIGGER trg_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ROW LEVEL SECURITY
-- The API writes with the service-role key (which bypasses RLS); these policies
-- govern any direct anon/authenticated access. Guest orders (user_id IS NULL)
-- are deliberately unreadable this way — they're only reachable by reference
-- through the API, which returns a reduced shape without the delivery address.
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "orders_select_own" ON orders;
CREATE POLICY "orders_select_own" ON orders FOR SELECT USING (
  (SELECT auth.uid()) = user_id
  OR EXISTS (
    SELECT 1 FROM order_items oi
    JOIN vendors v ON v.id = oi.vendor_id
    WHERE oi.order_id = orders.id AND v.user_id = (SELECT auth.uid())
  )
);

DROP POLICY IF EXISTS "order_items_select_own" ON order_items;
CREATE POLICY "order_items_select_own" ON order_items FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM orders o
    WHERE o.id = order_items.order_id AND o.user_id = (SELECT auth.uid())
  )
  OR EXISTS (SELECT 1 FROM vendors v WHERE v.id = order_items.vendor_id AND v.user_id = (SELECT auth.uid()))
);
