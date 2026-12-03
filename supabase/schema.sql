-- =========================================================================
-- PRAJWALA COMMUNITY DEVELOPMENT SOCIETY (PCDS)
-- SUPABASE POSTGRESQL DATABASE SCHEMA & MIGRATIONS
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. HERO SLIDES
CREATE TABLE IF NOT EXISTS public.hero_slides (
    id TEXT PRIMARY KEY,
    eyebrow TEXT,
    title TEXT NOT NULL,
    badge TEXT,
    tagline TEXT,
    motto TEXT,
    description TEXT,
    desktop_bg TEXT NOT NULL,
    mobile_bg TEXT NOT NULL,
    alt TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. MAJOR ACTIVITIES / SERVICES
CREATE TABLE IF NOT EXISTS public.activities (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    short_title TEXT NOT NULL,
    category TEXT,
    summary TEXT,
    full_description JSONB DEFAULT '[]'::JSONB,
    image TEXT,
    gallery_images JSONB DEFAULT '[]'::JSONB,
    highlights JSONB DEFAULT '[]'::JSONB,
    metrics JSONB DEFAULT '[]'::JSONB,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. GALLERY ITEMS
CREATE TABLE IF NOT EXISTS public.gallery_items (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image TEXT NOT NULL,
    caption TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. GOVERNING BODY
CREATE TABLE IF NOT EXISTS public.governing_body (
    id TEXT PRIMARY KEY,
    position TEXT NOT NULL,
    responsibility TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PROGRAMME IMPLEMENTATION TEAM
CREATE TABLE IF NOT EXISTS public.implementation_team (
    id TEXT PRIMARY KEY,
    position TEXT NOT NULL,
    responsibility TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ADVISORY & SUPPORT TEAM
CREATE TABLE IF NOT EXISTS public.advisory_team (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    designation TEXT NOT NULL,
    role TEXT NOT NULL,
    responsibilities TEXT NOT NULL,
    clinic TEXT,
    image TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. PARTNERS & SPONSORS
CREATE TABLE IF NOT EXISTS public.sponsors_partners (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT DEFAULT 'Corporate Partner',
    branch TEXT,
    tagline TEXT,
    description TEXT,
    logo TEXT,
    highlights JSONB DEFAULT '[]'::JSONB,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. IMPACT METRICS / COUNTERS
CREATE TABLE IF NOT EXISTS public.impact_metrics (
    id TEXT PRIMARY KEY,
    number INTEGER NOT NULL,
    suffix TEXT DEFAULT '',
    label TEXT NOT NULL,
    detail TEXT,
    icon_name TEXT DEFAULT 'Award',
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. WEBSITE PAGES (SEO & META)
CREATE TABLE IF NOT EXISTS public.website_pages (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    meta_title TEXT,
    meta_description TEXT,
    status TEXT DEFAULT 'published',
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. WEBSITE SECTIONS (DYNAMIC CONTENT BUILDER)
CREATE TABLE IF NOT EXISTS public.website_sections (
    id TEXT PRIMARY KEY,
    page_slug TEXT NOT NULL,
    section_key TEXT NOT NULL,
    section_title TEXT NOT NULL,
    content_json JSONB NOT NULL DEFAULT '{}'::JSONB,
    is_visible BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10B. SECTION CONTENTS (DRAFT / PUBLISHED / UNPUBLISHED / ARCHIVED WORKFLOW)
CREATE TABLE IF NOT EXISTS public.section_contents (
    id TEXT PRIMARY KEY,
    section_id TEXT NOT NULL,
    section_name TEXT NOT NULL,
    section_slug TEXT NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    image_url TEXT,
    cloudinary_public_id TEXT,
    image_alt TEXT,
    gallery_urls JSONB DEFAULT '[]'::JSONB,
    button_text TEXT,
    button_url TEXT,
    seo_title TEXT,
    seo_description TEXT,
    content_data JSONB DEFAULT '{}'::JSONB,
    published_snapshot JSONB,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'unpublished', 'archived')),
    is_enabled BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_by TEXT,
    updated_by TEXT,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_section_contents_slug_status
  ON public.section_contents (section_slug, status, is_enabled, display_order);

-- 10C. CONTENT AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.content_audit_logs (
    id TEXT PRIMARY KEY,
    content_id TEXT NOT NULL,
    section_slug TEXT NOT NULL,
    action TEXT NOT NULL,
    actor_email TEXT NOT NULL,
    details TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. CONTACT SUBMISSIONS
CREATE TABLE IF NOT EXISTS public.contact_submissions (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. MEDIA LIBRARY
CREATE TABLE IF NOT EXISTS public.media_library (
    id TEXT PRIMARY KEY,
    file_name TEXT NOT NULL,
    public_id TEXT,
    secure_url TEXT NOT NULL,
    folder TEXT DEFAULT 'prajwala/general',
    width INTEGER,
    height INTEGER,
    format TEXT,
    bytes INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. WEBSITE SETTINGS
CREATE TABLE IF NOT EXISTS public.website_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

-- Enable RLS on all tables
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.governing_body ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.implementation_team ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisory_team ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sponsors_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.impact_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.section_contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;

-- Public READ policies for active content
DROP POLICY IF EXISTS "Public Read Hero Slides" ON public.hero_slides;
CREATE POLICY "Public Read Hero Slides" ON public.hero_slides FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Activities" ON public.activities;
CREATE POLICY "Public Read Activities" ON public.activities FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Gallery" ON public.gallery_items;
CREATE POLICY "Public Read Gallery" ON public.gallery_items FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Governing Body" ON public.governing_body;
CREATE POLICY "Public Read Governing Body" ON public.governing_body FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Implementation Team" ON public.implementation_team;
CREATE POLICY "Public Read Implementation Team" ON public.implementation_team FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Advisory Team" ON public.advisory_team;
CREATE POLICY "Public Read Advisory Team" ON public.advisory_team FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Sponsors" ON public.sponsors_partners;
CREATE POLICY "Public Read Sponsors" ON public.sponsors_partners FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Impact Metrics" ON public.impact_metrics;
CREATE POLICY "Public Read Impact Metrics" ON public.impact_metrics FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Pages" ON public.website_pages;
CREATE POLICY "Public Read Pages" ON public.website_pages FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Sections" ON public.website_sections;
CREATE POLICY "Public Read Sections" ON public.website_sections FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Published Section Contents" ON public.section_contents;
CREATE POLICY "Public Read Published Section Contents" ON public.section_contents FOR SELECT USING (status = 'published' AND is_enabled = true);
DROP POLICY IF EXISTS "Admin Full Section Contents" ON public.section_contents;
CREATE POLICY "Admin Full Section Contents" ON public.section_contents FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Audit Logs" ON public.content_audit_logs;
CREATE POLICY "Admin Full Audit Logs" ON public.content_audit_logs FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Public Read Settings" ON public.website_settings;
CREATE POLICY "Public Read Settings" ON public.website_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Read Media" ON public.media_library;
CREATE POLICY "Public Read Media" ON public.media_library FOR SELECT USING (true);

-- Public INSERT for contact form
DROP POLICY IF EXISTS "Public Insert Contact Submissions" ON public.contact_submissions;
CREATE POLICY "Public Insert Contact Submissions" ON public.contact_submissions FOR INSERT WITH CHECK (true);

-- Authenticated Admin / Anon Key write access for administrative CRUD
DROP POLICY IF EXISTS "Admin Full Hero Slides" ON public.hero_slides;
CREATE POLICY "Admin Full Hero Slides" ON public.hero_slides FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Activities" ON public.activities;
CREATE POLICY "Admin Full Activities" ON public.activities FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Gallery" ON public.gallery_items;
CREATE POLICY "Admin Full Gallery" ON public.gallery_items FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Governing Body" ON public.governing_body;
CREATE POLICY "Admin Full Governing Body" ON public.governing_body FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Implementation Team" ON public.implementation_team;
CREATE POLICY "Admin Full Implementation Team" ON public.implementation_team FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Advisory Team" ON public.advisory_team;
CREATE POLICY "Admin Full Advisory Team" ON public.advisory_team FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Sponsors" ON public.sponsors_partners;
CREATE POLICY "Admin Full Sponsors" ON public.sponsors_partners FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Impact Metrics" ON public.impact_metrics;
CREATE POLICY "Admin Full Impact Metrics" ON public.impact_metrics FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Pages" ON public.website_pages;
CREATE POLICY "Admin Full Pages" ON public.website_pages FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Sections" ON public.website_sections;
CREATE POLICY "Admin Full Sections" ON public.website_sections FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Settings" ON public.website_settings;
CREATE POLICY "Admin Full Settings" ON public.website_settings FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Media" ON public.media_library;
CREATE POLICY "Admin Full Media" ON public.media_library FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin Full Contact Submissions" ON public.contact_submissions;
CREATE POLICY "Admin Full Contact Submissions" ON public.contact_submissions FOR ALL USING (true) WITH CHECK (true);

-- Realtime Publication (safe if already added)
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'hero_slides', 'activities', 'gallery_items', 'advisory_team',
    'sponsors_partners', 'impact_metrics', 'website_sections',
    'section_contents', 'website_settings'
  ]
  LOOP
    BEGIN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', tbl);
    EXCEPTION WHEN duplicate_object THEN
      NULL;
    END;
  END LOOP;
END $$;

-- Grant schema & table permissions to anon and authenticated roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- Create public Storage bucket 'pcds-media' for persistent image uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('pcds-media', 'pcds-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public Read pcds-media" ON storage.objects;
CREATE POLICY "Public Read pcds-media" ON storage.objects FOR SELECT USING (bucket_id = 'pcds-media');
DROP POLICY IF EXISTS "Public Upload pcds-media" ON storage.objects;
CREATE POLICY "Public Upload pcds-media" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'pcds-media');
DROP POLICY IF EXISTS "Public Update pcds-media" ON storage.objects;
CREATE POLICY "Public Update pcds-media" ON storage.objects FOR UPDATE USING (bucket_id = 'pcds-media');
DROP POLICY IF EXISTS "Public Delete pcds-media" ON storage.objects;
CREATE POLICY "Public Delete pcds-media" ON storage.objects FOR DELETE USING (bucket_id = 'pcds-media');
