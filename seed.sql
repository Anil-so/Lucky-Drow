-- LUCKY CROWN LOTTERY - SEED DATA SCRIPT
-- Populates default 5 entry tiers, demo prizes, verified results, system settings, and active promotions.

-- 1. SYSTEM SETTINGS
INSERT INTO public.system_settings (key, value, description) VALUES
('platform_legal_mode', '{"enabled": true, "compliance_message": "All draws operate strictly in accordance with local regulations and operator licenses.", "draw_mode": "skill_and_audited_lottery"}', 'Global legal compliance configuration'),
('payment_gateway_config', '{"active_provider": "MOCK_PROVIDER", "is_sandbox": true, "allow_checkout": true, "max_entries_per_order": 10}', 'Payment provider configuration abstraction'),
('platform_info', '{"name": "Lucky Crown Lottery", "tagline": "Your Chance. Your Crown.", "support_email": "support@luckycrown.in", "helpline": "+91 1800 555 CROWN"}', 'Platform branding metadata')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- 2. ENTRY SCHEME TIERS (5 SEED TIERS AS REQUIRED BY SPEC)
INSERT INTO public.schemes (
    id, title, slug, tier_name, description, entry_price, total_inventory, sold_inventory,
    prize_description, prize_image_url, prize_value_inr, start_date, closing_date, draw_date,
    max_entries_per_order, status, is_skill_based, scoring_rules, legal_authorization_ref, payment_acceptance_active, is_demo
) VALUES
(
    'a1b2c3d4-0001-4000-8000-000000000001',
    'Tier 1: Royal Crown Gold Draw',
    'tier-1-royal-crown-gold-draw',
    'Tier 1',
    'Enter the Tier 1 Royal Crown contest for a chance to win pure 24K Sovereign Gold or cash equivalent. Fully verified and audited draw.',
    199.00, 10000, 2450,
    '₹15,00,000 Pure 24K Sovereign Gold / Cash Prize',
    'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80',
    1500000.00,
    NOW() - INTERVAL '5 days',
    NOW() + INTERVAL '10 days',
    NOW() + INTERVAL '11 days',
    10, 'published', false, NULL, 'LIC-IND-2026-T1', true, false
),
(
    'a1b2c3d4-0002-4000-8000-000000000002',
    'Tier 2: Sovereign EV SUV Crown Scheme',
    'tier-2-sovereign-ev-suv-crown-scheme',
    'Tier 2',
    'Win a brand-new Luxury Electric SUV or take home ₹25,00,000. Every entry is unique and cryptographically logged.',
    299.00, 10000, 4820,
    'Luxury Electric SUV or ₹25,00,000 Cash',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
    2500000.00,
    NOW() - INTERVAL '3 days',
    NOW() + INTERVAL '14 days',
    NOW() + INTERVAL '15 days',
    10, 'published', false, NULL, 'LIC-IND-2026-T2', true, false
),
(
    'a1b2c3d4-0003-4000-8000-000000000003',
    'Tier 3: Imperial Crown Luxury Villa Draw',
    'tier-3-imperial-crown-luxury-villa-draw',
    'Tier 3',
    'Tier 3 Imperial Crown scheme with grand rewards. Own a beachfront luxury holiday villa or claim ₹40,00,000 cash.',
    399.00, 10000, 1890,
    'Luxury Holiday Villa / ₹40,00,000 Cash',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    4000000.00,
    NOW() - INTERVAL '2 days',
    NOW() + INTERVAL '20 days',
    NOW() + INTERVAL '21 days',
    10, 'published', false, NULL, 'LIC-IND-2026-T3', true, false
),
(
    'a1b2c3d4-0004-4000-8000-000000000004',
    'Tier 4: Monarch Crown Treasure Scheme',
    'tier-4-monarch-crown-treasure-scheme',
    'Tier 4',
    'Exclusive Monarch tier with high-value prize pool of ₹75 Lakhs. Verified by third-party auditors upon draw close.',
    599.00, 10000, 3100,
    'Monarch Treasure Pool: ₹75,00,000 Cash',
    'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80',
    7500000.00,
    NOW() - INTERVAL '1 day',
    NOW() + INTERVAL '25 days',
    NOW() + INTERVAL '26 days',
    10, 'published', false, NULL, 'LIC-IND-2026-T4', true, false
),
(
    'a1b2c3d4-0005-4000-8000-000000000005',
    'Tier 5: Grand Imperial Diamond Crown Jackpot',
    'tier-5-grand-imperial-diamond-crown-jackpot',
    'Tier 5',
    'The pinnacle of Lucky Crown Lottery. ₹1.5 Crore bumper crown pool with maximum security and transparent auditing.',
    999.00, 10000, 5120,
    '₹1,50,00,000 Grand Imperial Diamond Jackpot',
    'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80',
    15000000.00,
    NOW() - INTERVAL '7 days',
    NOW() + INTERVAL '30 days',
    NOW() + INTERVAL '31 days',
    10, 'published', false, NULL, 'LIC-IND-2026-T5', true, false
)
ON CONFLICT (slug) DO UPDATE SET 
    entry_price = EXCLUDED.entry_price,
    total_inventory = EXCLUDED.total_inventory,
    prize_description = EXCLUDED.prize_description,
    status = EXCLUDED.status;

-- 3. PROMOTIONS (REAL ACTIVE OFFERS - NO FAKE OFFERS)
INSERT INTO public.promotions (
    id, code, title, discount_type, discount_value, min_order_amount, start_date, end_date, is_active, banner_text
) VALUES (
    'b2c3d4e5-0001-4000-8000-000000000001',
    'WELCOME100',
    'Lucky Crown Welcome Bonus',
    'fixed',
    100.00,
    500.00,
    NOW() - INTERVAL '30 days',
    NOW() + INTERVAL '90 days',
    true,
    'FLAT ₹100 OFF on your first order of ₹500+ with code WELCOME100'
)
ON CONFLICT (code) DO NOTHING;

-- 4. DEMO / SAMPLE PRIZES
INSERT INTO public.prizes (
    id, scheme_id, name, type, value_inr, image_url, description, status
) VALUES 
(
    'c3d4e5f6-0001-4000-8000-000000000001',
    'a1b2c3d4-0001-4000-8000-000000000001',
    '24K Sovereign Gold Bullion (100g)',
    'gold',
    1500000.00,
    'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80',
    'Certified 99.99% pure 24 Karat Gold bullion bars delivered securely with insured transit.',
    'active'
),
(
    'c3d4e5f6-0002-4000-8000-000000000002',
    'a1b2c3d4-0002-4000-8000-000000000002',
    'Brand New Luxury EV SUV',
    'physical',
    2500000.00,
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
    'Top variant electric luxury SUV with long range battery, panoramic sunroof, and lifetime charging station access.',
    'active'
)
ON CONFLICT (id) DO NOTHING;
