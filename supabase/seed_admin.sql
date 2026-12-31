-- ============================================================================
-- BALAGH | بَلاغ — Admin Account Provisioning Script
-- Run this in the Supabase SQL Editor AFTER creating the administrator user
-- in Supabase Dashboard -> Authentication -> Users (Add User).
-- Replace the email and full_name values below with your real administrator's details.
-- ============================================================================

INSERT INTO public.profiles (id, full_name, email, role)
SELECT
  u.id,
  'System Administrator',
  u.email,
  'admin'
FROM auth.users AS u
WHERE lower(u.email) = lower('admin@your-domain.example')
ON CONFLICT (id) DO UPDATE
SET
  role = 'admin',
  email = EXCLUDED.email;
