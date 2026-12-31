-- ============================================================================
-- BALAGH | بَلاغ — 0002_rls_policies.sql
-- Strict Row Level Security policies across all exposed tables.
-- ============================================================================

-- Role verification helper backed by public.profiles
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, anon;

-- Enable RLS on all exposed tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- profiles: read-only for own profile or admins; no public registration/role edits
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "profiles_select_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_select_own_or_admin"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR public.is_admin());

-- Explicit deny for client inserts/updates/deletes (admin accounts are provisioned server-side)
DROP POLICY IF EXISTS "profiles_no_client_insert" ON public.profiles;
CREATE POLICY "profiles_no_client_insert"
  ON public.profiles
  FOR INSERT
  TO authenticated, anon
  WITH CHECK (false);

DROP POLICY IF EXISTS "profiles_no_client_update" ON public.profiles;
CREATE POLICY "profiles_no_client_update"
  ON public.profiles
  FOR UPDATE
  TO authenticated, anon
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "profiles_no_client_delete" ON public.profiles;
CREATE POLICY "profiles_no_client_delete"
  ON public.profiles
  FOR DELETE
  TO authenticated, anon
  USING (false);

-- ----------------------------------------------------------------------------
-- reports: public can submit ('new', unassigned); only admins can read/update/delete
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "reports_public_insert" ON public.reports;
CREATE POLICY "reports_public_insert"
  ON public.reports
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND assigned_to IS NULL
  );

DROP POLICY IF EXISTS "reports_admin_select" ON public.reports;
CREATE POLICY "reports_admin_select"
  ON public.reports
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "reports_admin_update" ON public.reports;
CREATE POLICY "reports_admin_update"
  ON public.reports
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "reports_admin_delete" ON public.reports;
CREATE POLICY "reports_admin_delete"
  ON public.reports
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- report_notes: administrators only
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "report_notes_admin_select" ON public.report_notes;
CREATE POLICY "report_notes_admin_select"
  ON public.report_notes
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "report_notes_admin_insert" ON public.report_notes;
CREATE POLICY "report_notes_admin_insert"
  ON public.report_notes
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin() AND admin_id = auth.uid());

DROP POLICY IF EXISTS "report_notes_admin_delete" ON public.report_notes;
CREATE POLICY "report_notes_admin_delete"
  ON public.report_notes
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- report_activity: administrators only (initial creation logged via trigger)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "report_activity_admin_select" ON public.report_activity;
CREATE POLICY "report_activity_admin_select"
  ON public.report_activity
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "report_activity_admin_insert" ON public.report_activity;
CREATE POLICY "report_activity_admin_insert"
  ON public.report_activity
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin() AND (admin_id IS NULL OR admin_id = auth.uid()));

DROP POLICY IF EXISTS "report_activity_admin_delete" ON public.report_activity;
CREATE POLICY "report_activity_admin_delete"
  ON public.report_activity
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- contact_messages: public can submit unread messages; only admins can read/manage
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "contact_messages_public_insert" ON public.contact_messages;
CREATE POLICY "contact_messages_public_insert"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'unread');

DROP POLICY IF EXISTS "contact_messages_admin_select" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_select"
  ON public.contact_messages
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "contact_messages_admin_update" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_update"
  ON public.contact_messages
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "contact_messages_admin_delete" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_delete"
  ON public.contact_messages
  FOR DELETE
  TO authenticated
  USING (public.is_admin());
