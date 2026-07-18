-- Supabase SQL Schema for AURA Jewelry E-commerce Website
-- Enable Row Level Security (RLS) and configure policies for clients and admin.

-- 1. Create Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    image TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price NUMERIC NOT NULL,
    original_price NUMERIC,
    images TEXT[] NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    category TEXT REFERENCES public.categories(slug) ON DELETE SET NULL,
    rating NUMERIC DEFAULT 5.0,
    material TEXT NOT NULL,
    size_guide TEXT NOT NULL,
    is_limited BOOLEAN DEFAULT false,
    is_new BOOLEAN DEFAULT false,
    is_bestseller BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Coupons Table
CREATE TABLE IF NOT EXISTS public.coupons (
    code TEXT PRIMARY KEY,
    discount_percentage INTEGER NOT NULL,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    items JSONB NOT NULL, -- Array of products and quantities
    total NUMERIC NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Pending', 'Shipped', 'Delivered')),
    tracking_number TEXT,
    coupon_code TEXT REFERENCES public.coupons(code) ON DELETE SET NULL,
    discount_amount NUMERIC DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Create Reviews Table
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id TEXT REFERENCES public.products(id) ON DELETE CASCADE,
    author TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Create Settings Table
CREATE TABLE IF NOT EXISTS public.settings (
    id INTEGER PRIMARY KEY CHECK (id = 1), -- Single row configuration
    banner_title TEXT NOT NULL,
    banner_subtitle TEXT NOT NULL,
    banner_image TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insert Default Settings Row
INSERT INTO public.settings (id, banner_title, banner_subtitle, banner_image)
VALUES (1, 'Jewelry that speaks quietly.', 'Timeless pieces inspired by simplicity, elegance, and modern East Asian femininity.', 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop')
ON CONFLICT (id) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

-- Setup Access Policies
-- Categories: Read public, Write admin
CREATE POLICY "Allow public read-only access to categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Allow admin full control of categories" ON public.categories FOR ALL USING (auth.role() = 'service_role');

-- Products: Read public, Write admin
CREATE POLICY "Allow public read-only access to products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow admin full control of products" ON public.products FOR ALL USING (auth.role() = 'service_role');

-- Coupons: Read public (for verification), Write admin
CREATE POLICY "Allow public read-only access to coupons" ON public.coupons FOR SELECT USING (true);
CREATE POLICY "Allow admin full control of coupons" ON public.coupons FOR ALL USING (auth.role() = 'service_role');

-- Reviews: Read public, Create authenticated/public, Delete admin
CREATE POLICY "Allow public read-only access to reviews" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Allow public inserts to reviews" ON public.reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admin full control of reviews" ON public.reviews FOR ALL USING (auth.role() = 'service_role');

-- Settings: Read public, Write admin
CREATE POLICY "Allow public read-only access to settings" ON public.settings FOR SELECT USING (true);
CREATE POLICY "Allow admin full control of settings" ON public.settings FOR ALL USING (auth.role() = 'service_role');

-- Orders: Create public, Read/Update admin only
CREATE POLICY "Allow public inserts to orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow admin full control of orders" ON public.orders FOR ALL USING (auth.role() = 'service_role');
