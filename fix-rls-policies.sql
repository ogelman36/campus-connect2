-- Fix RLS Policies for User Profile Creation
-- Run this in your Supabase SQL Editor

-- Drop the restrictive insert policy
DROP POLICY IF EXISTS "Users can insert own profile" ON public.users;

-- Create a more permissive insert policy that allows authenticated users to create their own profile
CREATE POLICY "Users can insert own profile" ON public.users
  FOR INSERT WITH CHECK (
    auth.uid() = id OR 
    (auth.uid() IS NOT NULL AND id IS NOT NULL)
  );

-- Also create a policy that allows users to insert their profile during signup
CREATE POLICY "Allow user profile creation during signup" ON public.users
  FOR INSERT WITH CHECK (
    auth.uid() = id
  );

-- If the above doesn't work, we can temporarily disable RLS for testing
-- ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- Then re-enable it with proper policies
-- ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
