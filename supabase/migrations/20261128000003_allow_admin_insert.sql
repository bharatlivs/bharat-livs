-- Allow users to insert themselves into the admin table during this temporary window
CREATE POLICY "Allow public admin insert temporarily" 
ON public.admin_users 
FOR INSERT 
WITH CHECK (true);
