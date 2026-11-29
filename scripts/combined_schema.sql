-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- CUSTOMERS (Profiles tied to Supabase Auth)
CREATE TABLE public.customer_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    is_phone_verified BOOLEAN DEFAULT false,
    address TEXT,
    postal_code TEXT,
    city TEXT,
    door_code TEXT,
    delivery_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ADMIN USERS
CREATE TABLE public.admin_users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'staff',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- BRANCHES
CREATE TABLE public.branches (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT,
    address TEXT,
    postal_code TEXT,
    city TEXT,
    country TEXT DEFAULT 'Sweden',
    phone TEXT,
    email TEXT,
    opening_hours TEXT,
    delivery_available BOOLEAN DEFAULT true,
    pickup_available BOOLEAN DEFAULT true,
    delivery_fee_sek DECIMAL(10,2),
    free_delivery_threshold_sek DECIMAL(10,2),
    estimated_delivery_time TEXT,
    is_active BOOLEAN DEFAULT true,
    badge TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- PRODUCTS
CREATE TABLE public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    swedish_name TEXT,
    brand TEXT,
    category_id TEXT NOT NULL,
    description TEXT,
    price_sek DECIMAL(10,2) NOT NULL,
    original_price_sek DECIMAL(10,2),
    weight TEXT,
    image_url TEXT,
    in_stock BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    is_best_seller BOOLEAN DEFAULT false,
    is_special_offer BOOLEAN DEFAULT false,
    origin_country TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- BRANCH INVENTORY
CREATE TABLE public.branch_inventory (
    product_id TEXT REFERENCES public.products(id) ON DELETE CASCADE,
    branch_id TEXT REFERENCES public.branches(id) ON DELETE CASCADE,
    stock INTEGER DEFAULT 0,
    PRIMARY KEY (product_id, branch_id)
);

-- ORDERS
CREATE TABLE public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT UNIQUE NOT NULL,
    customer_id UUID REFERENCES public.customer_profiles(id) ON DELETE SET NULL,
    branch_id TEXT REFERENCES public.branches(id),
    status TEXT NOT NULL DEFAULT 'pending',
    delivery_type TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'unpaid',
    subtotal_sek DECIMAL(10,2) NOT NULL,
    delivery_fee_sek DECIMAL(10,2) NOT NULL,
    total_sek DECIMAL(10,2) NOT NULL,
    delivery_address JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ORDER ITEMS
CREATE TABLE public.order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id TEXT REFERENCES public.products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price_sek DECIMAL(10,2) NOT NULL,
    is_sale_item BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- PAYMENTS
CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    provider TEXT NOT NULL, -- e.g., 'swish', 'stripe'
    provider_payment_id TEXT UNIQUE,
    amount_sek DECIMAL(10,2) NOT NULL,
    status TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ROW LEVEL SECURITY (RLS)

ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.branch_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Anyone can read active branches and products
CREATE POLICY "Public read active branches" ON public.branches FOR SELECT USING (is_active = true);
CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public read inventory" ON public.branch_inventory FOR SELECT USING (true);

-- Customers can read and update their own profiles
CREATE POLICY "Customers can read own profile" ON public.customer_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Customers can update own profile" ON public.customer_profiles FOR UPDATE USING (auth.uid() = id);

-- Customers can read their own orders and items
CREATE POLICY "Customers can read own orders" ON public.orders FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Customers can read own order items" ON public.order_items FOR SELECT USING (
    order_id IN (SELECT id FROM public.orders WHERE customer_id = auth.uid())
);

-- Admins can do everything (simplified for now)
CREATE POLICY "Admins full access profiles" ON public.customer_profiles USING (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "Admins full access branches" ON public.branches USING (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "Admins full access products" ON public.products USING (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "Admins full access inventory" ON public.branch_inventory USING (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "Admins full access orders" ON public.orders USING (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "Admins full access order items" ON public.order_items USING (auth.uid() IN (SELECT id FROM public.admin_users));
CREATE POLICY "Admins full access payments" ON public.payments USING (auth.uid() IN (SELECT id FROM public.admin_users));

-- 1. Add Unique Constraint to prevent multi-row bypass per product
ALTER TABLE public.order_items 
ADD CONSTRAINT unique_order_product UNIQUE (order_id, product_id);

-- 2. Enhanced Trigger Function with aggregate validation & transaction locking
CREATE OR REPLACE FUNCTION check_sale_quantity_limit()
RETURNS TRIGGER AS $$
DECLARE
    is_sale BOOLEAN;
    current_total_quantity INTEGER;
BEGIN
    -- Explicitly lock the order row to prevent concurrent bypass attempts
    PERFORM id FROM public.orders WHERE id = NEW.order_id FOR UPDATE;

    -- Check if the product is a sale item
    SELECT is_special_offer INTO is_sale FROM public.products WHERE id = NEW.product_id;
    
    IF is_sale THEN
        -- Calculate total quantity for this product in this order excluding the current row (if UPDATE)
        SELECT COALESCE(SUM(quantity), 0) INTO current_total_quantity 
        FROM public.order_items 
        WHERE order_id = NEW.order_id 
        AND product_id = NEW.product_id
        AND id != NEW.id;

        IF (current_total_quantity + NEW.quantity) > 2 THEN
            RAISE EXCEPTION 'Limited offer: Maximum 2 units per order for sale products.';
        END IF;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Bind the trigger to enforce the rule before insert or update
DROP TRIGGER IF EXISTS enforce_sale_quantity_limit ON public.order_items;
CREATE TRIGGER enforce_sale_quantity_limit
BEFORE INSERT OR UPDATE ON public.order_items
FOR EACH ROW
EXECUTE FUNCTION check_sale_quantity_limit();
-- Add email verification flag
ALTER TABLE public.customer_profiles 
ADD COLUMN IF NOT EXISTS is_email_verified BOOLEAN DEFAULT false;

-- Create a trigger function to automatically create/update customer profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.customer_profiles (id, email, full_name, is_phone_verified, is_email_verified)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', 'Customer'),
    CASE WHEN new.phone_confirmed_at IS NOT NULL THEN true ELSE false END,
    CASE WHEN new.email_confirmed_at IS NOT NULL THEN true ELSE false END
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    is_email_verified = CASE WHEN EXCLUDED.is_email_verified THEN true ELSE public.customer_profiles.is_email_verified END,
    is_phone_verified = CASE WHEN EXCLUDED.is_phone_verified THEN true ELSE public.customer_profiles.is_phone_verified END;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Bind the trigger to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
