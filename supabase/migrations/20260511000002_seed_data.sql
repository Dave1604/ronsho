-- =============================================================
-- Ronsho — Seed Data
-- =============================================================

-- ── TAILOR VENDORS ──────────────────────────────────────────
INSERT INTO vendors (id, user_id, shop_name, slug, description, logo_url, specialties, languages, location, city, state, verified, featured, rating, review_count, orders_completed, response_time, delivery_days_range, member_since, price_from, portfolio_images) VALUES
(
  'aaaaaaaa-0001-0001-0001-000000000001', NULL,
  'Adewale Johnson', 'adewale-johnson',
  'Expert tailor with over 15 years of experience specializing in traditional Yoruba attire and modern fusion styles.',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop',
  ARRAY['Agbada','Senator','Kaftan','Aso-ebi','Bridal'],
  ARRAY['English','Yoruba'],
  'Lagos, Nigeria', 'Lagos', 'Lagos State',
  true, true, 4.9, 312, 847, '< 1 hour', '7-14 days', '2019', 25000,
  ARRAY[
    'https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop'
  ]
),
(
  'aaaaaaaa-0001-0001-0001-000000000002', NULL,
  'Chioma Okafor', 'chioma-okafor',
  'Renowned Igbo fashion designer creating breathtaking George and Aso-oke masterpieces.',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=160&auto=format&fit=crop',
  ARRAY['Bridal','Aso-ebi','Corporate','George'],
  ARRAY['English','Igbo'],
  'Enugu, Nigeria', 'Enugu', 'Enugu State',
  true, true, 4.8, 245, 623, '< 2 hours', '10-18 days', '2020', 35000,
  ARRAY[
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=400&auto=format&fit=crop'
  ]
),
(
  'aaaaaaaa-0001-0001-0001-000000000003', NULL,
  'Ibrahim Musa', 'ibrahim-musa',
  'Master craftsman of Hausa traditional wear with impeccable precision and attention to detail.',
  'https://images.unsplash.com/photo-1542909168-82c3e7fdba3c?w=160&auto=format&fit=crop',
  ARRAY['Kaftan','Babariga','Agbada','Babban Riga'],
  ARRAY['English','Hausa','Arabic'],
  'Kano, Nigeria', 'Kano', 'Kano State',
  true, false, 4.7, 189, 445, '< 3 hours', '7-12 days', '2021', 20000,
  ARRAY[
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=400&auto=format&fit=crop'
  ]
),
(
  'aaaaaaaa-0001-0001-0001-000000000004', NULL,
  'Funmilayo Adeleke', 'funmilayo-adeleke',
  'Contemporary Yoruba fashion designer blending tradition with modern aesthetics.',
  'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=160&auto=format&fit=crop',
  ARRAY['Adire','Ankara','Corporate','Casual'],
  ARRAY['English','Yoruba'],
  'Ibadan, Nigeria', 'Ibadan', 'Oyo State',
  true, false, 4.6, 156, 378, '< 4 hours', '5-10 days', '2020', 15000,
  ARRAY[
    'https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop'
  ]
),
(
  'aaaaaaaa-0001-0001-0001-000000000005', NULL,
  'Emmanuel Obi', 'emmanuel-obi',
  'Aba-trained master tailor renowned for immaculate corporate suits and executive wear.',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=160&auto=format&fit=crop',
  ARRAY['Corporate','Suit','Senator','Casual'],
  ARRAY['English','Igbo'],
  'Aba, Nigeria', 'Aba', 'Abia State',
  true, true, 4.8, 203, 512, '< 2 hours', '10-14 days', '2018', 30000,
  ARRAY[
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop'
  ]
),
(
  'aaaaaaaa-0001-0001-0001-000000000006', NULL,
  'Amina Bello', 'amina-bello',
  'Award-winning designer specializing in fusion styles that marry Northern and Southern Nigerian traditions.',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&auto=format&fit=crop',
  ARRAY['Bridal','Aso-ebi','Kaftan','Ankara'],
  ARRAY['English','Hausa','Yoruba'],
  'Abuja, Nigeria', 'Abuja', 'FCT',
  true, true, 4.9, 287, 723, '< 1 hour', '7-14 days', '2017', 40000,
  ARRAY[
    'https://images.unsplash.com/photo-1590481651871-ab68de25d43d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=400&auto=format&fit=crop'
  ]
),
(
  'aaaaaaaa-0001-0001-0001-000000000007', NULL,
  'Seun Martins', 'seun-martins',
  'Young, bold and creative — I push the boundaries of Nigerian fashion with Afrofusion designs.',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop',
  ARRAY['Ankara','Casual','Corporate','Avant-garde'],
  ARRAY['English','Yoruba','French'],
  'Lagos, Nigeria', 'Lagos', 'Lagos State',
  true, false, 4.7, 178, 334, '< 3 hours', '5-12 days', '2022', 18000,
  ARRAY[
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop'
  ]
),
(
  'aaaaaaaa-0001-0001-0001-000000000008', NULL,
  'Grace Eze', 'grace-eze',
  'South-South fashion queen specializing in Ijaw and Kalabari traditional wear.',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=160&auto=format&fit=crop',
  ARRAY['Pelete-bite','Traditional','George','Bridal'],
  ARRAY['English','Ijaw','Pidgin'],
  'Port Harcourt, Nigeria', 'Port Harcourt', 'Rivers State',
  true, false, 4.8, 134, 289, '< 5 hours', '10-18 days', '2021', 28000,
  ARRAY[
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop'
  ]
);

-- ── PACKAGES ────────────────────────────────────────────────
INSERT INTO packages (vendor_id, name, price, delivery_days, features) VALUES
-- Adewale Johnson
('aaaaaaaa-0001-0001-0001-000000000001', 'Basic',   25000, 14, ARRAY['1 outfit','Standard fabric','2 fittings']),
('aaaaaaaa-0001-0001-0001-000000000001', 'Premium', 65000, 10, ARRAY['2 outfits','Premium fabric','3 fittings','Free alterations']),
('aaaaaaaa-0001-0001-0001-000000000001', 'Luxury',  150000, 7, ARRAY['3 outfits','Luxury fabric','Unlimited fittings','Home delivery']),
-- Chioma Okafor
('aaaaaaaa-0001-0001-0001-000000000002', 'Basic',   35000, 18, ARRAY['1 outfit','George fabric','2 fittings']),
('aaaaaaaa-0001-0001-0001-000000000002', 'Premium', 80000, 14, ARRAY['2 outfits','Premium George/Lace','3 fittings','Beading']),
('aaaaaaaa-0001-0001-0001-000000000002', 'Luxury',  200000, 10, ARRAY['Full bridal set','Luxury fabric','Unlimited fittings','Accessories']),
-- Ibrahim Musa
('aaaaaaaa-0001-0001-0001-000000000003', 'Basic',   20000, 12, ARRAY['1 kaftan','Local fabric','1 fitting']),
('aaaaaaaa-0001-0001-0001-000000000003', 'Premium', 55000, 9,  ARRAY['1 Agbada set','Premium Brocade','2 fittings']),
('aaaaaaaa-0001-0001-0001-000000000003', 'Luxury',  120000, 7, ARRAY['Full Babariga set','Imported Brocade','Goldwork embroidery']),
-- Funmilayo Adeleke
('aaaaaaaa-0001-0001-0001-000000000004', 'Basic',   15000, 10, ARRAY['1 outfit','Ankara fabric','1 fitting']),
('aaaaaaaa-0001-0001-0001-000000000004', 'Premium', 45000, 7,  ARRAY['2 outfits','Premium Adire','2 fittings','Free alteration']),
('aaaaaaaa-0001-0001-0001-000000000004', 'Luxury',  100000, 5, ARRAY['3 outfits','Bespoke fabric','Unlimited fittings']),
-- Emmanuel Obi
('aaaaaaaa-0001-0001-0001-000000000005', 'Basic',   30000, 14, ARRAY['1 suit','Local wool blend','2 fittings']),
('aaaaaaaa-0001-0001-0001-000000000005', 'Premium', 75000, 10, ARRAY['1 executive suit','Imported fabric','3 fittings','Full canvas']),
('aaaaaaaa-0001-0001-0001-000000000005', 'Luxury',  180000, 7, ARRAY['Full wardrobe (3)','Premium Italian fabric','Monogramming']),
-- Amina Bello
('aaaaaaaa-0001-0001-0001-000000000006', 'Basic',   40000, 14, ARRAY['1 outfit','Premium fabric','2 fittings']),
('aaaaaaaa-0001-0001-0001-000000000006', 'Premium', 90000, 10, ARRAY['2 outfits','Bespoke fabric','3 fittings','Stone setting']),
('aaaaaaaa-0001-0001-0001-000000000006', 'Luxury',  220000, 7, ARRAY['Full set (4)','Luxury fabric','Unlimited fittings','Photoshoot styling']),
-- Seun Martins
('aaaaaaaa-0001-0001-0001-000000000007', 'Basic',   18000, 12, ARRAY['1 outfit','Ankara fabric','1 fitting']),
('aaaaaaaa-0001-0001-0001-000000000007', 'Premium', 50000, 8,  ARRAY['2 outfits','Mixed fabrics','2 fittings','Styling session']),
('aaaaaaaa-0001-0001-0001-000000000007', 'Luxury',  110000, 5, ARRAY['Full look (3)','Exclusive prints','Photoshoot','Press kit']),
-- Grace Eze
('aaaaaaaa-0001-0001-0001-000000000008', 'Basic',   28000, 18, ARRAY['1 outfit','George fabric','2 fittings']),
('aaaaaaaa-0001-0001-0001-000000000008', 'Premium', 70000, 14, ARRAY['1 traditional set','Premium George','Coral & beading']),
('aaaaaaaa-0001-0001-0001-000000000008', 'Luxury',  160000, 10, ARRAY['Full bridal set','Imported George','Cultural consultation']);

-- ── PRODUCT VENDORS ─────────────────────────────────────────
INSERT INTO vendors (id, user_id, shop_name, slug, location, city, state, verified, is_active) VALUES
('bbbbbbbb-0001-0001-0001-000000000001', NULL, 'Ade Couture',   'ade-couture',   'Lagos, Nigeria',  'Lagos',  'Lagos State', true, true),
('bbbbbbbb-0001-0001-0001-000000000002', NULL, 'Lagos Styles',  'lagos-styles',  'Lagos, Nigeria',  'Lagos',  'Lagos State', true, true),
('bbbbbbbb-0001-0001-0001-000000000003', NULL, 'Abuja Threads', 'abuja-threads', 'Abuja, Nigeria',  'Abuja',  'FCT',         true, true),
('bbbbbbbb-0001-0001-0001-000000000004', NULL, 'Eko Fashion',   'eko-fashion',   'Lagos, Nigeria',  'Lagos',  'Lagos State', true, true),
('bbbbbbbb-0001-0001-0001-000000000005', NULL, 'Style Empire',  'style-empire',  'Lagos, Nigeria',  'Lagos',  'Lagos State', true, true),
('bbbbbbbb-0001-0001-0001-000000000006', NULL, 'Royal Attire',  'royal-attire',  'Abuja, Nigeria',  'Abuja',  'FCT',         true, true);

-- ── FABRIC VENDORS ──────────────────────────────────────────
INSERT INTO vendors (id, user_id, shop_name, slug, location, city, state, verified, is_active) VALUES
('cccccccc-0001-0001-0001-000000000001', NULL, 'Alaba Fabrics',          'alaba-fabrics',          'Lagos, Nigeria',    'Lagos',        'Lagos State', true, true),
('cccccccc-0001-0001-0001-000000000002', NULL, 'Balogun Market',         'balogun-market',         'Lagos, Nigeria',    'Lagos',        'Lagos State', true, true),
('cccccccc-0001-0001-0001-000000000003', NULL, 'Lagos Textile Hub',      'lagos-textile-hub',      'Lagos, Nigeria',    'Lagos',        'Lagos State', true, true),
('cccccccc-0001-0001-0001-000000000004', NULL, 'Oyo Weave Masters',      'oyo-weave-masters',      'Ibadan, Nigeria',   'Ibadan',       'Oyo State',   true, true),
('cccccccc-0001-0001-0001-000000000005', NULL, 'Ilorin Handweavers',     'ilorin-handweavers',     'Ilorin, Nigeria',   'Ilorin',       'Kwara State', true, true),
('cccccccc-0001-0001-0001-000000000006', NULL, 'Abeokuta Dye Works',     'abeokuta-dye-works',     'Abeokuta, Nigeria', 'Abeokuta',     'Ogun State',  true, true),
('cccccccc-0001-0001-0001-000000000007', NULL, 'Premium Lace Lagos',     'premium-lace-lagos',     'Lagos, Nigeria',    'Lagos',        'Lagos State', true, true),
('cccccccc-0001-0001-0001-000000000008', NULL, 'Apapa Fabrics',          'apapa-fabrics',          'Lagos, Nigeria',    'Lagos',        'Lagos State', true, true),
('cccccccc-0001-0001-0001-000000000009', NULL, 'Onitsha George Traders', 'onitsha-george-traders', 'Onitsha, Nigeria',  'Onitsha',      'Anambra State', true, true);

-- ── PRODUCTS ────────────────────────────────────────────────
INSERT INTO products (vendor_id, name, price, original_price, images, category, style, fabric, colors, tags, rating, review_count, delivery_days) VALUES
('bbbbbbbb-0001-0001-0001-000000000001', 'Ankara Print Agbada Set', 45000, 65000,
  ARRAY['https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop'],
  'men', 'Agbada', 'Ankara', ARRAY['#e67e22','#2c3e50','#8e44ad'], ARRAY['Sale','Top Rated']::product_tag[], 4.8, 124, '7-10 days'),
('bbbbbbbb-0001-0001-0001-000000000002', 'Aso-ebi Bridal Gown', 85000, 120000,
  ARRAY['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop'],
  'women', 'Bridal', 'Lace', ARRAY['#fff','#f8c8d4','#c8a96e'], ARRAY['Featured','Top Rated']::product_tag[], 4.9, 87, '14-21 days'),
('bbbbbbbb-0001-0001-0001-000000000003', 'Senator Kaftan Set', 28000, 35000,
  ARRAY['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop'],
  'men', 'Senator', 'Cotton', ARRAY['#1a5276','#922b21','#1e8449'], ARRAY['New']::product_tag[], 4.5, 56, '5-7 days'),
('bbbbbbbb-0001-0001-0001-000000000001', 'Adire Print Wrapper Set', 18500, 24000,
  ARRAY['https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop'],
  'women', 'Traditional', 'Adire', ARRAY['#1a5276','#7d6608','#6c3483'], ARRAY['Sale']::product_tag[], 4.6, 203, '3-5 days'),
('bbbbbbbb-0001-0001-0001-000000000004', 'Couples Ankara Matching Set', 52000, 70000,
  ARRAY['https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop'],
  'couple', 'Casual', 'Ankara', ARRAY['#e74c3c','#2ecc71','#f39c12'], ARRAY['New','Featured']::product_tag[], 4.7, 45, '10-14 days'),
('bbbbbbbb-0001-0001-0001-000000000002', 'Kids Ankara Dress', 8500, 12000,
  ARRAY['https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop'],
  'kids', 'Casual', 'Ankara', ARRAY['#f39c12','#e74c3c','#8e44ad'], ARRAY['Sale','New']::product_tag[], 4.4, 32, '3-5 days'),
('bbbbbbbb-0001-0001-0001-000000000005', 'Corporate Suit — Ankara Accent', 65000, 80000,
  ARRAY['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop'],
  'corporate', 'Corporate', 'Wool Blend', ARRAY['#2c3e50','#1a5276','#922b21'], ARRAY['Featured']::product_tag[], 4.8, 78, '14-18 days'),
('bbbbbbbb-0001-0001-0001-000000000003', 'Aso-oke Gele & Wrapper', 32000, 48000,
  ARRAY['https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop'],
  'women', 'Traditional', 'Aso-oke', ARRAY['#c8a96e','#8e44ad','#e74c3c'], ARRAY['Top Rated','Sale']::product_tag[], 4.9, 156, '7-10 days'),
('bbbbbbbb-0001-0001-0001-000000000006', 'Embroidered Kaftan — Luxury', 95000, 130000,
  ARRAY['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop'],
  'discounted', 'Kaftan', 'Brocade', ARRAY['#c8a96e','#2c3e50','#922b21'], ARRAY['Sale','Top Rated']::product_tag[], 4.9, 211, '10-14 days'),
('bbbbbbbb-0001-0001-0001-000000000004', 'Lace Blouse & Wrapper Set', 22000, 30000,
  ARRAY['https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop'],
  'discounted', 'Casual', 'Lace', ARRAY['#fff','#f8c8d4','#1a5276'], ARRAY['Sale']::product_tag[], 4.3, 67, '5-7 days'),
('bbbbbbbb-0001-0001-0001-000000000005', 'Brocade Babariga', 55000, 72000,
  ARRAY['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=400&auto=format&fit=crop'],
  'men', 'Babariga', 'Brocade', ARRAY['#c8a96e','#1e8449','#1a5276'], ARRAY['Featured']::product_tag[], 4.7, 93, '14-21 days'),
('bbbbbbbb-0001-0001-0001-000000000006', 'George Wrapper & Blouse', 38000, 50000,
  ARRAY['https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop'],
  'women', 'Traditional', 'George', ARRAY['#e74c3c','#c8a96e','#8e44ad'], ARRAY['Top Rated']::product_tag[], 4.8, 134, '7-10 days'),
('bbbbbbbb-0001-0001-0001-000000000001', 'New Collection Ankara Jumpsuit', 25000, NULL,
  ARRAY['https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop'],
  'new', 'Casual', 'Ankara', ARRAY['#e74c3c','#f39c12','#2ecc71'], ARRAY['New']::product_tag[], 4.5, 12, '5-7 days'),
('bbbbbbbb-0001-0001-0001-000000000002', 'Ankara Shirt & Trouser', 18000, NULL,
  ARRAY['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop'],
  'new', 'Casual', 'Ankara', ARRAY['#1a5276','#e74c3c','#f39c12'], ARRAY['New']::product_tag[], 4.6, 8, '5-7 days'),
('bbbbbbbb-0001-0001-0001-000000000003', 'Kids Boys Senator Suit', 12000, 16000,
  ARRAY['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop'],
  'kids', 'Senator', 'Cotton', ARRAY['#1a5276','#922b21','#2c3e50'], ARRAY['Sale']::product_tag[], 4.4, 21, '3-5 days'),
('bbbbbbbb-0001-0001-0001-000000000004', 'Couple Lace Bridal Set', 110000, 145000,
  ARRAY['https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop'],
  'couple', 'Bridal', 'Lace', ARRAY['#fff','#f8c8d4','#c8a96e'], ARRAY['Featured','Top Rated']::product_tag[], 4.9, 58, '21-28 days'),
('bbbbbbbb-0001-0001-0001-000000000005', 'Corporate Women Blazer Set', 42000, 55000,
  ARRAY['https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop'],
  'corporate', 'Corporate', 'Wool Blend', ARRAY['#2c3e50','#922b21','#1a5276'], ARRAY['Featured']::product_tag[], 4.7, 89, '10-14 days'),
('bbbbbbbb-0001-0001-0001-000000000006', 'Embroidered Boubou', 35000, 50000,
  ARRAY['https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop'],
  'discounted', 'Boubou', 'Cotton', ARRAY['#fff','#c8a96e','#1e8449'], ARRAY['Sale']::product_tag[], 4.6, 45, '7-10 days'),
('bbbbbbbb-0001-0001-0001-000000000001', 'Adire Tie-Dye Dress', 14500, NULL,
  ARRAY['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop'],
  'new', 'Casual', 'Adire', ARRAY['#1a5276','#6c3483','#1e8449'], ARRAY['New']::product_tag[], 4.5, 6, '3-5 days'),
('bbbbbbbb-0001-0001-0001-000000000002', 'Aso-oke Agbada Deluxe', 78000, 100000,
  ARRAY['https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop'],
  'men', 'Agbada', 'Aso-oke', ARRAY['#c8a96e','#8e44ad','#1a5276'], ARRAY['Top Rated','Featured']::product_tag[], 4.9, 178, '14-21 days');

-- ── FABRICS ─────────────────────────────────────────────────
INSERT INTO fabrics (vendor_id, name, material, price_per_yard, colors, images, gender, occasions, in_stock, tags, featured) VALUES
('cccccccc-0001-0001-0001-000000000001', 'Royal Blue Ankara Print',   'Ankara',  2500,  ARRAY['#1a5276','#2980b9'], ARRAY['https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Casual','Corporate'],     true,  ARRAY['Bestseller'],         true),
('cccccccc-0001-0001-0001-000000000002', 'Scarlet Ankara Bold Print',  'Ankara',  2800,  ARRAY['#e74c3c','#c0392b'], ARRAY['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop'], 'women', ARRAY['Wedding','Owambe'],      true,  ARRAY['New','Featured'],     true),
('cccccccc-0001-0001-0001-000000000001', 'Forest Green Ankara',        'Ankara',  2200,  ARRAY['#1e8449','#27ae60'], ARRAY['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Casual','Traditional'], true,  ARRAY[]::text[],             false),
('cccccccc-0001-0001-0001-000000000003', 'Golden Ankara Geometric',    'Ankara',  3200,  ARRAY['#d4ac0d','#f39c12'], ARRAY['https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Wedding','Corporate'],  true,  ARRAY['Bestseller'],         true),
('cccccccc-0001-0001-0001-000000000004', 'Purple Aso-oke Etu',         'Aso-oke', 8500,  ARRAY['#8e44ad','#6c3483'], ARRAY['https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Wedding','Traditional'], true,  ARRAY['Premium','Bestseller'], true),
('cccccccc-0001-0001-0001-000000000004', 'Cream Aso-oke Sanyan',       'Aso-oke', 9500,  ARRAY['#fdf2e9','#e8d5b7'], ARRAY['https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Wedding','Traditional'], true,  ARRAY['Premium'],            false),
('cccccccc-0001-0001-0001-000000000005', 'Navy Aso-oke Alabere',       'Aso-oke', 7800,  ARRAY['#154360','#1a5276'], ARRAY['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop'], 'men',   ARRAY['Wedding','Owambe'],     true,  ARRAY[]::text[],             false),
('cccccccc-0001-0001-0001-000000000005', 'Crimson Aso-oke',            'Aso-oke', 8000,  ARRAY['#922b21','#c0392b'], ARRAY['https://images.unsplash.com/photo-1528822855466-1f9de9d4ff66?w=400&auto=format&fit=crop'], 'women', ARRAY['Wedding'],              false, ARRAY[]::text[],             false),
('cccccccc-0001-0001-0001-000000000006', 'Indigo Adire Eleko',         'Adire',   3500,  ARRAY['#154360','#1a5276'], ARRAY['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Casual','Traditional'], true,  ARRAY['Handmade','Bestseller'], true),
('cccccccc-0001-0001-0001-000000000006', 'Earth Tone Adire Oniko',     'Adire',   3200,  ARRAY['#7d6608','#a04000'], ARRAY['https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Casual','Cultural'],    true,  ARRAY['Handmade'],           false),
('cccccccc-0001-0001-0001-000000000007', 'French Lace — White',        'Lace',    12000, ARRAY['#ffffff','#f2f3f4'], ARRAY['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop'], 'women', ARRAY['Wedding','Bridal'],     true,  ARRAY['Premium','Bestseller'], true),
('cccccccc-0001-0001-0001-000000000007', 'Swiss Lace — Ivory',         'Lace',    10500, ARRAY['#f5f5dc','#faf0e6'], ARRAY['https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=400&auto=format&fit=crop'], 'women', ARRAY['Wedding','Bridal'],     true,  ARRAY['Premium'],            false),
('cccccccc-0001-0001-0001-000000000008', 'Black French Lace',          'Lace',    11000, ARRAY['#000000','#1a1a1a'], ARRAY['https://images.unsplash.com/photo-1558769132-40a05c5e9e0d?w=400&auto=format&fit=crop'], 'women', ARRAY['Corporate','Events'],   true,  ARRAY['Premium','New'],      false),
('cccccccc-0001-0001-0001-000000000008', 'Gold Brocade',               'Brocade', 6500,  ARRAY['#d4ac0d','#c8a96e'], ARRAY['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&auto=format&fit=crop'], 'unisex', ARRAY['Wedding','Owambe'],    true,  ARRAY['Bestseller'],         false),
('cccccccc-0001-0001-0001-000000000009', 'Red Royal George',           'George',  15000, ARRAY['#922b21','#e74c3c'], ARRAY['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop'], 'women', ARRAY['Wedding','Traditional'], true,  ARRAY['Premium','Bestseller'], true),
('cccccccc-0001-0001-0001-000000000009', 'Blue Velvet George',         'George',  14000, ARRAY['#154360','#1a5276'], ARRAY['https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format&fit=crop'], 'women', ARRAY['Wedding','Traditional'], true,  ARRAY['Premium'],            false);
