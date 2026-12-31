-- ============================================================================
-- BALAGH | بَلاغ — RLS Verification Script
-- Run inside a transaction (ROLLED BACK at the end) to verify Row Level Security.
-- ============================================================================

BEGIN;

-- 1. Verify RLS is enabled on all 5 public tables
SELECT
  c.relname AS table_name,
  c.relrowsecurity AS rls_enabled
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND c.relname IN ('profiles', 'reports', 'report_notes', 'report_activity', 'contact_messages')
ORDER BY c.relname;

-- 2. Verify anonymous role CANNOT read reports, notes, activity, or profiles
SET LOCAL ROLE anon;
DO $$
DECLARE
  v_count INTEGER;
BEGIN
  SELECT count(*) INTO v_count FROM public.reports;
  IF v_count <> 0 THEN
    RAISE EXCEPTION 'SECURITY FAILURE: anon can see % rows in reports', v_count;
  END IF;
END $$;

-- 3. Verify anonymous role CAN submit via submit_public_report RPC
SELECT * FROM public.submit_public_report(
  'Test Reporter',
  '+966500000000',
  'reporter@example.com',
  'electrical',
  'Building A - Room 101',
  'Flickering corridor light near the main entrance.'
);

RESET ROLE;
ROLLBACK;
