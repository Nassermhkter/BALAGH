-- BALAGH 0004: public achievements gallery and admin-only management
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 160),
  description TEXT NOT NULL DEFAULT '' CHECK (char_length(description) <= 1200),
  image_path TEXT NOT NULL UNIQUE,
  image_url TEXT NOT NULL,
  achievement_date DATE NOT NULL,
  published BOOLEAN NOT NULL DEFAULT false,
  created_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT achievements_image_path_valid CHECK (image_path ~ '^achievements/[0-9a-fA-F-]{36}/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$')
);
CREATE INDEX IF NOT EXISTS idx_achievements_public_date ON public.achievements(published, achievement_date DESC);
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS achievements_public_read ON public.achievements;
CREATE POLICY achievements_public_read ON public.achievements FOR SELECT TO anon, authenticated USING (published = true OR public.is_admin());
DROP POLICY IF EXISTS achievements_admin_insert ON public.achievements;
CREATE POLICY achievements_admin_insert ON public.achievements FOR INSERT TO authenticated WITH CHECK (public.is_admin() AND created_by = auth.uid());
DROP POLICY IF EXISTS achievements_admin_update ON public.achievements;
CREATE POLICY achievements_admin_update ON public.achievements FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS achievements_admin_delete ON public.achievements;
CREATE POLICY achievements_admin_delete ON public.achievements FOR DELETE TO authenticated USING (public.is_admin());
GRANT SELECT ON public.achievements TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.achievements TO authenticated;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('achievement-images','achievement-images',true,5242880,ARRAY['image/jpeg','image/png','image/webp'])
ON CONFLICT (id) DO UPDATE SET public=true,file_size_limit=5242880,allowed_mime_types=ARRAY['image/jpeg','image/png','image/webp'];
DROP POLICY IF EXISTS achievement_images_public_read ON storage.objects;
CREATE POLICY achievement_images_public_read ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id='achievement-images');
DROP POLICY IF EXISTS achievement_images_admin_insert ON storage.objects;
CREATE POLICY achievement_images_admin_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id='achievement-images' AND public.is_admin() AND name ~ '^achievements/[0-9a-fA-F-]{36}/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$');
DROP POLICY IF EXISTS achievement_images_admin_update ON storage.objects;
CREATE POLICY achievement_images_admin_update ON storage.objects FOR UPDATE TO authenticated USING (bucket_id='achievement-images' AND public.is_admin()) WITH CHECK (bucket_id='achievement-images' AND public.is_admin());
DROP POLICY IF EXISTS achievement_images_admin_delete ON storage.objects;
CREATE POLICY achievement_images_admin_delete ON storage.objects FOR DELETE TO authenticated USING (bucket_id='achievement-images' AND public.is_admin());
