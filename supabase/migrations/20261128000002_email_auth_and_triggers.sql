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
