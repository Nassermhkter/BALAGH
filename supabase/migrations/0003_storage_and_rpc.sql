-- ============================================================================
-- BALAGH | بَلاغ — 0003_storage_and_rpc.sql
-- Private storage bucket 'report-attachments' (5 MB max, JPG/PNG/WEBP)
-- + Secure public submission RPC returning reference_number without exposing SELECT.
-- ============================================================================

-- 1. Create private storage bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'report-attachments',
  'report-attachments',
  false,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

-- 2. Storage RLS policies on storage.objects
-- Public users can ONLY upload new files under reports/<uuid>/<filename>.<ext>
DROP POLICY IF EXISTS "report_attachments_public_insert" ON storage.objects;
CREATE POLICY "report_attachments_public_insert"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'report-attachments'
    AND name ~ '^reports/[0-9a-fA-F-]{36}/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$'
  );

-- Only administrators can read/sign/download uploaded photographs
DROP POLICY IF EXISTS "report_attachments_admin_select" ON storage.objects;
CREATE POLICY "report_attachments_admin_select"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'report-attachments'
    AND public.is_admin()
  );

-- Only administrators can delete attachments
DROP POLICY IF EXISTS "report_attachments_admin_delete" ON storage.objects;
CREATE POLICY "report_attachments_admin_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'report-attachments'
    AND public.is_admin()
  );

-- 3. Secure public submission RPC
-- Allows public users to submit a report and receive their unique reference_number
-- without granting SELECT permission on public.reports.
CREATE OR REPLACE FUNCTION public.submit_public_report(
  p_full_name TEXT,
  p_phone TEXT,
  p_email TEXT DEFAULT NULL,
  p_category TEXT DEFAULT 'other',
  p_location TEXT DEFAULT '',
  p_description TEXT DEFAULT '',
  p_image_path TEXT DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  reference_number TEXT,
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id UUID;
  v_ref TEXT;
  v_created_at TIMESTAMPTZ;
  v_clean_email TEXT;
  v_clean_image TEXT;
BEGIN
  v_clean_email := NULLIF(lower(trim(COALESCE(p_email, ''))), '');
  v_clean_image := NULLIF(trim(COALESCE(p_image_path, '')), '');

  INSERT INTO public.reports (
    full_name,
    phone,
    email,
    category,
    location,
    description,
    image_path,
    status,
    assigned_to
  )
  VALUES (
    trim(COALESCE(p_full_name, '')),
    trim(COALESCE(p_phone, '')),
    v_clean_email,
    trim(COALESCE(p_category, '')),
    trim(COALESCE(p_location, '')),
    trim(COALESCE(p_description, '')),
    v_clean_image,
    'new',
    NULL
  )
  RETURNING reports.id, reports.reference_number, reports.created_at
  INTO v_id, v_ref, v_created_at;

  RETURN QUERY SELECT v_id, v_ref, v_created_at;
END;
$$;

REVOKE ALL ON FUNCTION public.submit_public_report(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_public_report(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
