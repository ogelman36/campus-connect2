-- Add role column to users table for role-based UX
-- Run this in your Supabase SQL Editor

-- Add role column (idempotent)
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS role TEXT;

-- Create index for role queries
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);

-- Update existing users to have a default role based on is_provider
UPDATE public.users 
SET role = CASE 
  WHEN is_provider = true THEN 'provider'
  ELSE 'user'
END 
WHERE role IS NULL;

-- Make role NOT NULL after setting defaults
ALTER TABLE public.users ALTER COLUMN role SET NOT NULL;

-- Add constraint to ensure valid roles
ALTER TABLE public.users ADD CONSTRAINT check_valid_role 
CHECK (role IN ('user', 'provider'));
