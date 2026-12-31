-- ============================================================================
-- BALAGH | بَلاغ — 0001_initial_schema.sql
-- Core PostgreSQL schema: profiles, reports, report_notes, report_activity,
-- contact_messages, sequences, constraints, indexes, and triggers.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Sequence for human-readable sequential report numbers
CREATE SEQUENCE IF NOT EXISTS public.report_reference_seq START WITH 1001 INCREMENT BY 1;

-- 1. profiles: role-backed administrator accounts linked to auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email TEXT NOT NULL UNIQUE CHECK (char_length(trim(email)) BETWEEN 5 AND 254),
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- 2. reports: maintenance and facility issue reports
CREATE TABLE IF NOT EXISTS public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) BETWEEN 6 AND 30),
  email TEXT CHECK (
    email IS NULL
    OR (
      char_length(trim(email)) BETWEEN 5 AND 254
      AND email ~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$'
    )
  ),
  category TEXT NOT NULL CHECK (
    category IN (
      'electrical',
      'plumbing',
      'furniture',
      'doors_windows',
      'air_conditioning',
      'cleaning',
      'internet_network',
      'equipment',
      'other'
    )
  ),
  location TEXT NOT NULL CHECK (char_length(trim(location)) BETWEEN 2 AND 200),
  description TEXT NOT NULL CHECK (char_length(trim(description)) BETWEEN 10 AND 4000),
  image_path TEXT CHECK (
    image_path IS NULL
    OR image_path ~ '^reports/[0-9a-fA-F-]{36}/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$'
  ),
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'under_review', 'in_progress', 'resolved', 'rejected')
  ),
  assigned_to TEXT CHECK (
    assigned_to IS NULL OR char_length(trim(assigned_to)) BETWEEN 2 AND 120
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reports_status ON public.reports(status);
CREATE INDEX IF NOT EXISTS idx_reports_category ON public.reports(category);
CREATE INDEX IF NOT EXISTS idx_reports_created_at ON public.reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reports_reference_number ON public.reports(reference_number);

-- 3. report_notes: internal administrative notes
CREATE TABLE IF NOT EXISTS public.report_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.reports(id) ON DELETE CASCADE,
  admin_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  note TEXT NOT NULL CHECK (char_length(trim(note)) BETWEEN 1 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_report_notes_report_id ON public.report_notes(report_id, created_at DESC);

-- 4. report_activity: complete audit trail of status & assignment events
CREATE TABLE IF NOT EXISTS public.report_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.reports(id) ON DELETE CASCADE,
  admin_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL CHECK (char_length(trim(action)) BETWEEN 2 AND 250),
  old_status TEXT CHECK (
    old_status IS NULL
    OR old_status IN ('new', 'under_review', 'in_progress', 'resolved', 'rejected')
  ),
  new_status TEXT CHECK (
    new_status IS NULL
    OR new_status IN ('new', 'under_review', 'in_progress', 'resolved', 'rejected')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_report_activity_report_id ON public.report_activity(report_id, created_at DESC);

-- 5. contact_messages: inquiries submitted via the public Contact page
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (
    char_length(trim(email)) BETWEEN 5 AND 254
    AND email ~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$'
  ),
  phone TEXT CHECK (phone IS NULL OR char_length(trim(phone)) BETWEEN 6 AND 30),
  subject TEXT NOT NULL CHECK (char_length(trim(subject)) BETWEEN 2 AND 200),
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 10 AND 4000),
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON public.contact_messages(created_at DESC);

-- ============================================================================
-- Triggers & Helper Functions
-- ============================================================================

-- Automatically generate unique reference number if omitted
CREATE OR REPLACE FUNCTION public.generate_report_reference()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  seq_val BIGINT;
  date_part TEXT;
  rand_suffix TEXT;
BEGIN
  seq_val := nextval('public.report_reference_seq');
  date_part := to_char(now() AT TIME ZONE 'UTC', 'YYYYMMDD');
  rand_suffix := upper(substr(encode(gen_random_bytes(2), 'hex'), 1, 3));
  RETURN 'BLG-' || date_part || '-' || lpad(seq_val::TEXT, 4, '0') || rand_suffix;
END;
$$;

CREATE OR REPLACE FUNCTION public.before_insert_report()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.reference_number IS NULL OR trim(NEW.reference_number) = '' THEN
    NEW.reference_number := public.generate_report_reference();
  END IF;
  NEW.full_name := trim(NEW.full_name);
  NEW.phone := trim(NEW.phone);
  IF NEW.email IS NOT NULL AND trim(NEW.email) = '' THEN
    NEW.email := NULL;
  ELSIF NEW.email IS NOT NULL THEN
    NEW.email := lower(trim(NEW.email));
  END IF;
  NEW.location := trim(NEW.location);
  NEW.description := trim(NEW.description);
  NEW.created_at := COALESCE(NEW.created_at, now());
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_reports_before_insert ON public.reports;
CREATE TRIGGER trg_reports_before_insert
  BEFORE INSERT ON public.reports
  FOR EACH ROW
  EXECUTE FUNCTION public.before_insert_report();

-- Maintain updated_at timestamp on reports
CREATE OR REPLACE FUNCTION public.before_update_report()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := now();
  IF NEW.assigned_to IS NOT NULL AND trim(NEW.assigned_to) = '' THEN
    NEW.assigned_to := NULL;
  ELSIF NEW.assigned_to IS NOT NULL THEN
    NEW.assigned_to := trim(NEW.assigned_to);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_reports_before_update ON public.reports;
CREATE TRIGGER trg_reports_before_update
  BEFORE UPDATE ON public.reports
  FOR EACH ROW
  EXECUTE FUNCTION public.before_update_report();

-- Automatically record initial 'report_created' activity event
CREATE OR REPLACE FUNCTION public.after_insert_report_activity()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.report_activity (report_id, admin_id, action, old_status, new_status)
  VALUES (NEW.id, NULL, 'report_created', NULL, NEW.status);
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_reports_after_insert ON public.reports;
CREATE TRIGGER trg_reports_after_insert
  AFTER INSERT ON public.reports
  FOR EACH ROW
  EXECUTE FUNCTION public.after_insert_report_activity();
