-- Quick Fix for RLS Issues
-- Run this in your Supabase SQL Editor to temporarily disable RLS for testing

-- Temporarily disable RLS on users table
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- After testing, you can re-enable it with:
-- ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
