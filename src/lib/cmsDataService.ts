import { supabase } from './supabaseClient';
import {
  ACTIVITIES,
  GALLERY_ITEMS,
  GOVERNING_BODY,
  IMPLEMENTATION_TEAM,
  ADVISORY_TEAM,
  IMPACT_METRICS,
  ORG_INFO,
  ABOUT_TEXT,
  VISION_MISSION_VALUES,
  OBJECTIVES,
  ActivityItem,
  GalleryItem,
  GoverningBodyMember,
  AdvisoryMember,
  ImpactMetric,
} from '../data/pcdsData';

// Initial Hero slides matching latest requirements
export interface HeroSlideRecord {
  id: string;
  eyebrow: string;
  title: string;
  badge: string;
  tagline: string;
  motto: string;
  description: string;
  desktop_bg: string;
  mobile_bg: string;
  alt: string;
  display_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export const INITIAL_HERO_SLIDES: HeroSlideRecord[] = [
  {
    id: 'hero-1',
    eyebrow: 'Together for a Better Tomorrow',
    title: 'Prajwala Community Development Society',
    badge: 'Guntur • Estd. 03 August 2019',
    tagline: 'Serving Humanity with Compassion, Dignity & Hope',
    motto: 'SERVE • EMPOWER • TRANSFORM',
    description:
      'A non-profit organization committed to improving the quality of life of underprivileged communities through sustainable social development initiatives.',
    desktop_bg: '/assets/backgrounds/hero-desktop.png',
    mobile_bg: '/assets/backgrounds/hero-mobile.png',
    alt: 'Prajwala Community Development Society Happy Children',
    display_order: 1,
    is_active: true,
  },
  {
    id: 'hero-2',
    eyebrow: 'Dignity & Care for Senior Citizens',
    title: 'PCDS Old Age Home & Community Healthcare',
    badge: '25 Residents • 46+ Senior Citizens Supported',
    tagline: 'Safe Shelter, Nutritious Food, Medical Care & Emotional Support',
    motto: 'CARE • RESPECT • BELONGING',
    description:
      'Operating our Old Age Home in Guntur alongside free medical camps, voluntary blood donation drives, and hair donation campaigns for cancer patients.',
    desktop_bg: '/assets/backgrounds/hero-old-age-home.png',
    mobile_bg: '/assets/backgrounds/hero-old-age-home.png',
    alt: 'PCDS Old Age Home & Senior Care Healthcare with Caregiver and Smiling Seniors',
    display_order: 2,
    is_active: true,
  },
  {
    id: 'hero-3',
    eyebrow: 'Empowering Women, Youth & Children',
    title: 'Education, Sparsha Counselling & Legal Awareness',
    badge: '320+ Women Trained • 3,000+ Students Reached',
    tagline: 'Building Self-Reliant, Safe and Inclusive Communities',
    motto: 'LEARN • PROTECT • LEAD',
    description:
      'Driving Sparsha counselling & self-defence, women’s empowerment, child protection awareness (112 & 1098), free legal aid, vocational tailoring, and 6,515+ tree plantations.',
    desktop_bg: '/assets/backgrounds/hero-empowerment.png',
    mobile_bg: '/assets/backgrounds/hero-empowerment.png',
    alt: 'Education, Sparsha Counselling, Women Empowerment, Legal Aid & Environment',
    display_order: 3,
    is_active: true,
  },
  {
    id: 'hero-4',
    eyebrow: 'Compassion in Action • Cancer & Health Support',
    title: 'Hair Donation, Blood Drives & Free Medical Camps',
    badge: '40+ Hair Donors • 250+ Blood Units Donated',
    tagline: 'Restoring Confidence, Saving Lives & Serving Rural Communities',
    motto: 'GIVE • HEAL • INSPIRE',
    description:
      'Organizing voluntary blood donation camps, hair donation drives for cancer patients, and free multi-specialty health checkups with dedicated medical advisors.',
    desktop_bg: '/assets/activities/hair-donation.jpg',
    mobile_bg: '/assets/activities/hair-donation.jpg',
    alt: 'Hair Donation for Cancer Patients and Community Healthcare Camps',
    display_order: 4,
    is_active: true,
  },
  {
    id: 'hero-5',
    eyebrow: 'Sustainable Future & Emergency Relief',
    title: 'Green Plantation Drives, COVID-19 & Disaster Relief',
    badge: '6,515+ Saplings Planted • 12,574+ Meals Served',
    tagline: 'Protecting Nature and Standing Strong in Every Crisis',
    motto: 'PLANT • PROTECT • SUSTAIN',
    description:
      'Leading large-scale tree plantation campaigns across Guntur alongside emergency food, ration, and medical relief for families during floods and crises.',
    desktop_bg: '/assets/activities/environment.jpg',
    mobile_bg: '/assets/activities/environment.jpg',
    alt: 'Environmental Protection, Tree Plantation & Community Disaster Relief',
    display_order: 5,
    is_active: true,
  },
];

export interface SponsorRecord {
  id: string;
  name: string;
  category: string;
  branch: string;
  tagline: string;
  description: string;
  logo: string;
  highlights: string[];
  display_order: number;
  is_active: boolean;
}

export const INITIAL_SPONSORS: SponsorRecord[] = [
  {
    id: 'malabar-gold-guntur',
    name: 'Malabar Gold & Diamonds',
    category: 'Daily Morning Breakfast / Tiffin Sponsor',
    branch: 'Guntur Branch',
    tagline: 'CSR Community Nourishment Partner',
    description:
      'Generous daily sponsorship of wholesome, fresh, and hygienic morning breakfast and tiffin for all elderly residents of PCDS Old Age Home in Guntur.',
    logo: '/assets/sponsors/malabar-gold-diamonds.png',
    highlights: [
      '365 Days Daily Morning Tiffin for all 25+ resident senior citizens',
      'Dedicated Corporate Social Responsibility partnership',
      'Promoting nutrition, health, and dignity in elder care',
    ],
    display_order: 1,
    is_active: true,
  },
];

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status: 'pending' | 'read' | 'resolved';
  created_at: string;
}

export interface MediaItem {
  id: string;
  file_name: string;
  public_id?: string;
  secure_url: string;
  folder: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  created_at: string;
}

export type ContentStatus = 'draft' | 'published' | 'unpublished' | 'archived';

export interface SectionContentRecord {
  id: string;
  section_id: string;
  section_name: string;
  section_slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  image_url?: string;
  cloudinary_public_id?: string;
  image_alt?: string;
  gallery_urls?: string[];
  button_text?: string;
  button_url?: string;
  seo_title?: string;
  seo_description?: string;
  content_data?: Record<string, any>;
  published_snapshot?: Record<string, any> | null;
  status: ContentStatus;
  is_enabled: boolean;
  display_order: number;
  created_by?: string;
  updated_by?: string;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContentAuditLog {
  id: string;
  content_id: string;
  section_slug: string;
  action: string;
  actor_email: string;
  details?: string;
  created_at: string;
}

export const WEBSITE_SECTION_DEFINITIONS = [
  { id: 'sec-hero', name: 'Home / Hero Section', slug: 'home-hero' },
  { id: 'sec-about', name: 'About Section', slug: 'about-us' },
  { id: 'sec-services', name: 'Services & Major Activities', slug: 'services' },
  { id: 'sec-sparsha', name: 'Sparsha Counselling Centre', slug: 'sparsha-counselling' },
  { id: 'sec-doctors', name: 'Doctors & Medical Advisors', slug: 'doctors-advisors' },
  { id: 'sec-psychology', name: 'Psychology Experts', slug: 'psychology-experts' },
  { id: 'sec-self-defence', name: 'Self-Defence Trainers', slug: 'self-defence-trainers' },
  { id: 'sec-gallery', name: 'Gallery', slug: 'gallery' },
  { id: 'sec-testimonials', name: 'Testimonials', slug: 'testimonials' },
  { id: 'sec-contact', name: 'Contact Section', slug: 'contact' },
];

const STORAGE_PREFIX = 'pcds_cms_';

function getLocal<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocal<T>(key: string, data: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('pcds-cms-updated', { detail: { key } }));
    }
  } catch (err) {
    console.warn('LocalStorage save error:', err);
  }
}

function markLocalDirty(key: string): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + 'dirty_' + key, '1');
  } catch {}
}

function clearLocalDirty(key: string): void {
  try {
    localStorage.removeItem(STORAGE_PREFIX + 'dirty_' + key);
  } catch {}
}

function isLocalDirty(key: string): boolean {
  try {
    return localStorage.getItem(STORAGE_PREFIX + 'dirty_' + key) === '1';
  } catch {
    return false;
  }
}

async function runSupabaseWrite(
  key: string,
  op: PromiseLike<{ error: any }>
): Promise<void> {
  try {
    const res = await Promise.race([
      op,
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(() => resolve({ error: new Error('Supabase write timeout') }), 1500)
      ),
    ]);
    if (res?.error) markLocalDirty(key);
    else clearLocalDirty(key);
  } catch {
    markLocalDirty(key);
  }
}

// -------------------------------------------------------------
// CMS DATA SERVICE METHODS
// -------------------------------------------------------------

export const CmsService = {
  // 1. HERO SLIDES
  async getHeroSlides(): Promise<HeroSlideRecord[]> {
    const all = await this.getAllHeroSlides();
    return all.filter((s) => s.is_active);
  },

  async getAllHeroSlides(): Promise<HeroSlideRecord[]> {
    const deleted = getLocal<string[]>('deleted_hero_slides', []);
    let rows = getLocal<HeroSlideRecord[]>('hero_slides_all', INITIAL_HERO_SLIDES);
    if (!isLocalDirty('hero_slides')) {
      try {
        const { data, error } = await supabase
          .from('hero_slides')
          .select('*')
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          rows = data as HeroSlideRecord[];
        }
      } catch {}
    }
    const merged: HeroSlideRecord[] = [];
    for (const def of INITIAL_HERO_SLIDES) {
      if (deleted.includes(def.id)) continue;
      const override = rows.find((r) => r.id === def.id);
      merged.push(override ? { ...def, ...override } : def);
    }
    for (const r of rows) {
      if (!deleted.includes(r.id) && !merged.some((m) => m.id === r.id)) {
        merged.push(r);
      }
    }
    return merged.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
  },

  async saveHeroSlide(slide: Partial<HeroSlideRecord>): Promise<HeroSlideRecord> {
    const existing = await this.getAllHeroSlides();
    const id = slide.id || `hero-${Date.now()}`;
    const newSlide: HeroSlideRecord = {
      id,
      eyebrow: slide.eyebrow || 'Prajwala Initiative',
      title: slide.title || 'New Slide Title',
      badge: slide.badge || 'Community Welfare',
      tagline: slide.tagline || '',
      motto: slide.motto || '',
      description: slide.description || '',
      desktop_bg: slide.desktop_bg || '/assets/backgrounds/hero-desktop.png',
      mobile_bg: slide.mobile_bg || '/assets/backgrounds/hero-mobile.png',
      alt: slide.alt || slide.title || 'Hero Banner',
      display_order: slide.display_order ?? existing.length + 1,
      is_active: slide.is_active ?? true,
      updated_at: new Date().toISOString(),
    };

    try {
      const { error } = await supabase.from('hero_slides').upsert(newSlide);
      if (error) markLocalDirty('hero_slides');
      else clearLocalDirty('hero_slides');
    } catch (err) {
      markLocalDirty('hero_slides');
      console.warn('Supabase upsert failed, updating local copy:', err);
    }

    const updated = existing.some((s) => s.id === id)
      ? existing.map((s) => (s.id === id ? newSlide : s))
      : [...existing, newSlide];
    setLocal('hero_slides_all', updated);
    setLocal('hero_slides', updated.filter((s) => s.is_active));
    return newSlide;
  },

  async deleteHeroSlide(id: string): Promise<boolean> {
    try {
      const { error } = await supabase.from('hero_slides').delete().eq('id', id);
      if (error) markLocalDirty('hero_slides');
      else clearLocalDirty('hero_slides');
    } catch {
      markLocalDirty('hero_slides');
    }
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_hero_slides', []), id]));
    setLocal('deleted_hero_slides', deleted);
    const existing = await this.getAllHeroSlides();
    const updated = existing.filter((s) => s.id !== id);
    setLocal('hero_slides_all', updated);
    setLocal('hero_slides', updated.filter((s) => s.is_active));
    return true;
  },

  // 2. MAJOR ACTIVITIES / SERVICES
  async getActivities(): Promise<ActivityItem[]> {
    const deleted = getLocal<string[]>('deleted_activities', []);
    let rows = getLocal<ActivityItem[]>('activities', ACTIVITIES);
    if (!isLocalDirty('activities')) {
      try {
        const { data, error } = await supabase
          .from('activities')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          rows = data.map((d: any) => ({
            slug: d.slug,
            title: d.title,
            shortTitle: d.short_title,
            category: d.category,
            summary: d.summary || '',
            fullDescription: d.full_description || [],
            image: d.image,
            galleryImages: d.gallery_images || [],
            highlights: d.highlights || [],
            metrics: d.metrics || [],
          }));
        }
      } catch {}
    }

    const merged: ActivityItem[] = [];
    for (const def of ACTIVITIES) {
      if (deleted.includes(def.slug)) continue;
      const override = rows.find((r) => r.slug === def.slug);
      merged.push(override ? { ...def, ...override } : def);
    }
    for (const r of rows) {
      if (!deleted.includes(r.slug) && !merged.some((m) => m.slug === r.slug)) {
        merged.push(r);
      }
    }
    try {
      localStorage.setItem(STORAGE_PREFIX + 'activities', JSON.stringify(merged));
    } catch {}
    return merged;
  },

  async saveActivity(activity: ActivityItem): Promise<ActivityItem> {
    const defaultIdx = ACTIVITIES.findIndex((a) => a.slug === activity.slug);
    const dbPayload = {
      id: activity.slug,
      slug: activity.slug,
      title: activity.title,
      short_title: activity.shortTitle,
      category: activity.category,
      summary: activity.summary,
      full_description: activity.fullDescription,
      image: activity.image,
      gallery_images: activity.galleryImages || [],
      highlights: activity.highlights || [],
      metrics: activity.metrics || [],
      display_order: defaultIdx >= 0 ? defaultIdx + 1 : 99,
      is_active: true,
      updated_at: new Date().toISOString(),
    };

    const { error } = await Promise.race([
      supabase.from('activities').upsert(dbPayload).select().single(),
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database request timed out. Please check your connection and retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to save activity to Supabase database.');
    }

    clearLocalDirty('activities');
    const deleted = getLocal<string[]>('deleted_activities', []).filter((s) => s !== activity.slug);
    setLocal('deleted_activities', deleted);

    const localRows = getLocal<ActivityItem[]>('activities', ACTIVITIES);
    const updated = localRows.some((a) => a.slug === activity.slug)
      ? localRows.map((a) => (a.slug === activity.slug ? activity : a))
      : [...localRows, activity];
    setLocal('activities', updated);
    return activity;
  },

  async deleteActivity(slug: string): Promise<boolean> {
    const { error } = await Promise.race([
      supabase.from('activities').delete().eq('slug', slug),
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database delete timed out. Please retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to delete activity from Supabase database.');
    }

    clearLocalDirty('activities');
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_activities', []), slug]));
    setLocal('deleted_activities', deleted);
    const localRows = getLocal<ActivityItem[]>('activities', ACTIVITIES);
    setLocal('activities', localRows.filter((a) => a.slug !== slug));
    return true;
  },

  // 3. GALLERY ITEMS (Cross-device Supabase-first sync)
  async getGalleryItems(): Promise<GalleryItem[]> {
    const localDeleted = getLocal<string[]>('deleted_gallery', []);
    let rows: GalleryItem[] | null = null;
    const inactiveIds = new Set<string>(localDeleted);

    try {
      const { data, error } = await Promise.race([
        supabase
          .from('gallery_items')
          .select('*')
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: false }),
        new Promise<{ data: null; error: Error }>((resolve) =>
          setTimeout(() => resolve({ data: null, error: new Error('timeout') }), 6000)
        ),
      ]);

      if (!error && Array.isArray(data)) {
        rows = [];
        for (const d of data as any[]) {
          const id = String(d.id);
          if (d.is_active === false) {
            inactiveIds.add(id);
            continue;
          }
          rows.push({
            id,
            title: d.title,
            category: d.category,
            image: d.image,
            caption: d.caption || '',
          });
        }
      }
    } catch {}

    const sourceRows = rows !== null ? rows : getLocal<GalleryItem[]>('gallery_items', GALLERY_ITEMS);
    const merged: GalleryItem[] = [];
    for (const r of sourceRows) {
      if (!inactiveIds.has(r.id) && !merged.some((m) => m.id === r.id)) {
        merged.push(r);
      }
    }
    for (const def of GALLERY_ITEMS) {
      if (!inactiveIds.has(def.id) && !merged.some((m) => m.id === def.id)) {
        merged.push(def);
      }
    }
    try {
      localStorage.setItem(STORAGE_PREFIX + 'gallery_items', JSON.stringify(merged));
    } catch {}
    return merged;
  },

  async syncLocalGalleryToCloud(): Promise<number> {
    try {
      const localRows = getLocal<GalleryItem[]>('gallery_items', []);
      if (!localRows || localRows.length === 0) return 0;

      const { data: remoteRows, error } = await supabase
        .from('gallery_items')
        .select('id');
      if (error || !Array.isArray(remoteRows)) return 0;

      const remoteIds = new Set(remoteRows.map((r: any) => String(r.id)));
      const defaultIds = new Set(GALLERY_ITEMS.map((g) => g.id));
      const toUpload = localRows.filter(
        (item) => item.id && item.image && !remoteIds.has(item.id) && !defaultIds.has(item.id)
      );

      if (toUpload.length === 0) {
        clearLocalDirty('gallery_items');
        return 0;
      }

      const now = new Date().toISOString();
      const payloads = toUpload.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category || 'Old Age Home',
        image: item.image,
        caption: item.caption || '',
        display_order: 0,
        is_active: true,
        updated_at: now,
      }));

      const { error: upsertErr } = await supabase.from('gallery_items').upsert(payloads);
      if (!upsertErr) {
        clearLocalDirty('gallery_items');
        return payloads.length;
      }
    } catch {}
    return 0;
  },

  async saveGalleryItem(item: GalleryItem): Promise<GalleryItem> {
    const id = item.id || `gallery-${Date.now()}`;
    const now = new Date().toISOString();
    const payload = {
      id,
      title: item.title,
      category: item.category,
      image: item.image,
      caption: item.caption || '',
      display_order: 0,
      is_active: true,
      updated_at: now,
    };

    const { error } = await Promise.race([
      supabase.from('gallery_items').upsert(payload),
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database request timed out. Please check your connection and retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to save gallery photo to Supabase database.');
    }

    clearLocalDirty('gallery_items');
    const deleted = getLocal<string[]>('deleted_gallery', []).filter((d) => d !== id);
    setLocal('deleted_gallery', deleted);

    const localRows = getLocal<GalleryItem[]>('gallery_items', GALLERY_ITEMS);
    const savedItem: GalleryItem = { ...item, id };
    const updated = localRows.some((g) => g.id === id)
      ? localRows.map((g) => (g.id === id ? savedItem : g))
      : [savedItem, ...localRows];
    setLocal('gallery_items', updated);
    return savedItem;
  },

  async deleteGalleryItem(id: string): Promise<boolean> {
    const isDefaultItem = GALLERY_ITEMS.some((g) => g.id === id);
    const op = isDefaultItem
      ? supabase.from('gallery_items').upsert({
          id,
          title: 'Archived',
          category: 'Archived',
          image: '',
          caption: '',
          display_order: 999,
          is_active: false,
          updated_at: new Date().toISOString(),
        })
      : supabase.from('gallery_items').delete().eq('id', id);

    const { error } = await Promise.race([
      op,
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database delete timed out. Please retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to delete gallery photo from Supabase database.');
    }

    clearLocalDirty('gallery_items');
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_gallery', []), id]));
    setLocal('deleted_gallery', deleted);
    const localRows = getLocal<GalleryItem[]>('gallery_items', GALLERY_ITEMS);
    setLocal('gallery_items', localRows.filter((g) => g.id !== id));
    return true;
  },

  // 4. GOVERNING BODY
  async getGoverningBody(): Promise<GoverningBodyMember[]> {
    const deleted = getLocal<string[]>('deleted_governing', []);
    let rows: GoverningBodyMember[] = getLocal<GoverningBodyMember[]>('governing_body', GOVERNING_BODY);
    if (!isLocalDirty('governing_body')) {
      try {
        const { data, error } = await supabase
          .from('governing_body')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          rows = data as GoverningBodyMember[];
        }
      } catch {}
    }
    const merged = [...rows];
    for (const def of GOVERNING_BODY) {
      if (
        !deleted.includes(def.position) &&
        !merged.some((m) => m.position.toLowerCase() === def.position.toLowerCase())
      ) {
        merged.push(def);
      }
    }
    return merged.filter((m) => !deleted.includes(m.position));
  },

  async saveGoverningBodyMember(member: GoverningBodyMember): Promise<GoverningBodyMember> {
    const id = member.id || member.position.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const existing = await this.getGoverningBody();
    try {
      const { error } = await supabase.from('governing_body').upsert({
        id,
        position: member.position,
        responsibility: member.responsibility,
      });
      if (error) markLocalDirty('governing_body');
      else clearLocalDirty('governing_body');
    } catch {
      markLocalDirty('governing_body');
    }
    const deleted = getLocal<string[]>('deleted_governing', []).filter((p) => p !== member.position);
    setLocal('deleted_governing', deleted);
    const updated = existing.some((m) => m.position === member.position || (m.id && m.id === member.id))
      ? existing.map((m) => (m.position === member.position || (m.id && m.id === member.id) ? member : m))
      : [...existing, member];
    setLocal('governing_body', updated);
    return member;
  },

  async deleteGoverningBodyMember(position: string): Promise<boolean> {
    const existing = await this.getGoverningBody();
    const id = position.toLowerCase().replace(/[^a-z0-9]/g, '-');
    try {
      const { error } = await supabase.from('governing_body').delete().eq('id', id);
      if (error) markLocalDirty('governing_body');
    } catch {
      markLocalDirty('governing_body');
    }
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_governing', []), position]));
    setLocal('deleted_governing', deleted);
    setLocal('governing_body', existing.filter((m) => m.position !== position));
    return true;
  },

  // 5. IMPLEMENTATION TEAM
  async getImplementationTeam(): Promise<Array<{ position: string; responsibility: string }>> {
    const deleted = getLocal<string[]>('deleted_implementation', []);
    let rows = getLocal('implementation_team', IMPLEMENTATION_TEAM);
    if (!isLocalDirty('implementation_team')) {
      try {
        const { data, error } = await supabase
          .from('implementation_team')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          rows = data;
        }
      } catch {}
    }
    const merged = [...rows];
    for (const def of IMPLEMENTATION_TEAM) {
      if (
        !deleted.includes(def.position) &&
        !merged.some((m) => m.position.toLowerCase() === def.position.toLowerCase())
      ) {
        merged.push(def);
      }
    }
    return merged.filter((m) => !deleted.includes(m.position));
  },

  async saveImplementationTeamMember(member: {
    position: string;
    responsibility: string;
  }): Promise<void> {
    const existing = await this.getImplementationTeam();
    try {
      const { error } = await supabase.from('implementation_team').upsert({
        id: member.position.toLowerCase().replace(/\s+/g, '-'),
        position: member.position,
        responsibility: member.responsibility,
      });
      if (error) markLocalDirty('implementation_team');
      else clearLocalDirty('implementation_team');
    } catch {
      markLocalDirty('implementation_team');
    }
    const deleted = getLocal<string[]>('deleted_implementation', []).filter((p) => p !== member.position);
    setLocal('deleted_implementation', deleted);
    const updated = existing.some((m) => m.position === member.position)
      ? existing.map((m) => (m.position === member.position ? member : m))
      : [...existing, member];
    setLocal('implementation_team', updated);
  },

  async deleteImplementationTeamMember(position: string): Promise<boolean> {
    const existing = await this.getImplementationTeam();
    const id = position.toLowerCase().replace(/\s+/g, '-');
    try {
      const { error } = await supabase.from('implementation_team').delete().eq('id', id);
      if (error) markLocalDirty('implementation_team');
    } catch {
      markLocalDirty('implementation_team');
    }
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_implementation', []), position]));
    setLocal('deleted_implementation', deleted);
    setLocal('implementation_team', existing.filter((m) => m.position !== position));
    return true;
  },

  // 6. ADVISORY TEAM
  async getAdvisoryTeam(): Promise<AdvisoryMember[]> {
    const deleted = getLocal<string[]>('deleted_advisory', []);
    let rows: AdvisoryMember[] = getLocal<AdvisoryMember[]>('advisory_team', ADVISORY_TEAM);
    if (!isLocalDirty('advisory_team')) {
      try {
        const { data, error } = await supabase
          .from('advisory_team')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          rows = data as AdvisoryMember[];
        }
      } catch {}
    }
    // Always preserve canonical past ADVISORY_TEAM members (unless deleted) + any newly added members
    const merged: AdvisoryMember[] = [];
    for (const def of ADVISORY_TEAM) {
      if (deleted.includes(def.name)) continue;
      const override = rows.find((r) => r.name.toLowerCase() === def.name.toLowerCase());
      if (override) {
        const hasCustomImage =
          override.image &&
          override.image.trim() !== '' &&
          override.image !== '/assets/logo/pcds-logo.png';
        merged.push({
          ...def,
          ...override,
          image: hasCustomImage ? override.image : def.image,
        });
      } else {
        merged.push(def);
      }
    }
    for (const r of rows) {
      if (
        !deleted.includes(r.name) &&
        !merged.some((m) => m.name.toLowerCase() === r.name.toLowerCase())
      ) {
        merged.push(r);
      }
    }
    return merged;
  },

  async saveAdvisoryMember(member: AdvisoryMember): Promise<AdvisoryMember> {
    const existing = await this.getAdvisoryTeam();
    const deleted = getLocal<string[]>('deleted_advisory', []).filter((n) => n !== member.name);
    setLocal('deleted_advisory', deleted);
    const updated = existing.some((m) => m.name.toLowerCase() === member.name.toLowerCase())
      ? existing.map((m) => (m.name.toLowerCase() === member.name.toLowerCase() ? member : m))
      : [...existing, member];
    setLocal('advisory_team', updated);
    await runSupabaseWrite(
      'advisory_team',
      supabase.from('advisory_team').upsert({
        id: member.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        ...member,
      })
    );
    return member;
  },

  async deleteAdvisoryMember(name: string): Promise<boolean> {
    const existing = await this.getAdvisoryTeam();
    const id = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_advisory', []), name]));
    setLocal('deleted_advisory', deleted);
    setLocal('advisory_team', existing.filter((m) => m.name !== name));
    await runSupabaseWrite('advisory_team', supabase.from('advisory_team').delete().eq('id', id));
    return true;
  },

  // 7. PARTNERS & SPONSORS
  async getSponsors(): Promise<SponsorRecord[]> {
    const deleted = getLocal<string[]>('deleted_sponsors', []);
    let rows = getLocal<SponsorRecord[]>('sponsors', INITIAL_SPONSORS);
    if (!isLocalDirty('sponsors')) {
      try {
        const { data, error } = await supabase
          .from('sponsors_partners')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          rows = data as SponsorRecord[];
        }
      } catch {}
    }
    const merged: SponsorRecord[] = [];
    for (const def of INITIAL_SPONSORS) {
      if (deleted.includes(def.id)) continue;
      const override = rows.find((r) => r.id === def.id);
      merged.push(override ? { ...def, ...override } : def);
    }
    for (const r of rows) {
      if (!deleted.includes(r.id) && !merged.some((m) => m.id === r.id)) {
        merged.push(r);
      }
    }
    return merged;
  },

  async saveSponsor(sponsor: SponsorRecord): Promise<SponsorRecord> {
    const now = new Date().toISOString();
    const dbPayload = {
      id: sponsor.id,
      name: sponsor.name,
      category: sponsor.category,
      branch: sponsor.branch,
      tagline: sponsor.tagline,
      description: sponsor.description,
      logo: sponsor.logo,
      highlights: sponsor.highlights || [],
      display_order: sponsor.display_order || 1,
      is_active: sponsor.is_active ?? true,
      updated_at: now,
    };

    const { data, error } = await Promise.race([
      supabase.from('sponsors_partners').upsert(dbPayload).select().single(),
      new Promise<{ data: null; error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ data: null, error: new Error('Database request timed out. Please check your connection and retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to save partner to Supabase database.');
    }

    const saved = (data || dbPayload) as SponsorRecord;
    clearLocalDirty('sponsors');
    const deleted = getLocal<string[]>('deleted_sponsors', []).filter((id) => id !== saved.id);
    setLocal('deleted_sponsors', deleted);
    const localRows = getLocal<SponsorRecord[]>('sponsors', INITIAL_SPONSORS);
    const updated = localRows.some((s) => s.id === saved.id)
      ? localRows.map((s) => (s.id === saved.id ? saved : s))
      : [...localRows, saved];
    setLocal('sponsors', updated);
    return saved;
  },

  async deleteSponsor(id: string): Promise<boolean> {
    const { error } = await Promise.race([
      supabase.from('sponsors_partners').delete().eq('id', id),
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database delete timed out. Please retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to delete partner from Supabase database.');
    }

    clearLocalDirty('sponsors');
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_sponsors', []), id]));
    setLocal('deleted_sponsors', deleted);
    const localRows = getLocal<SponsorRecord[]>('sponsors', INITIAL_SPONSORS);
    setLocal('sponsors', localRows.filter((s) => s.id !== id));
    return true;
  },

  subscribeToCmsChanges(onUpdate: () => void): () => void {
    try {
      const channel = supabase
        .channel('pcds-live-sync')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'advisory_team' }, onUpdate)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'sponsors_partners' }, onUpdate)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'gallery_items' }, onUpdate)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'hero_slides' }, onUpdate)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'activities' }, onUpdate)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'impact_metrics' }, onUpdate)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'website_settings' }, onUpdate)
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch {
      return () => {};
    }
  },

  // 8. IMPACT METRICS
  async getImpactMetrics(): Promise<ImpactMetric[]> {
    const deleted = getLocal<string[]>('deleted_impact_metrics', []);
    let rows = getLocal<ImpactMetric[]>('impact_metrics', IMPACT_METRICS);
    if (!isLocalDirty('impact_metrics')) {
      try {
        const { data, error } = await supabase
          .from('impact_metrics')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true });

        if (!error && data && data.length > 0) {
          rows = data.map((d: any) => ({
            id: String(d.id),
            number: Number(d.number) || 0,
            suffix: d.suffix || '',
            label: d.label,
            detail: d.detail || '',
            iconName: d.icon_name || 'Award',
          }));
        }
      } catch {}
    }

    const merged: ImpactMetric[] = [];
    for (const def of IMPACT_METRICS) {
      if (deleted.includes(def.id)) continue;
      const override = rows.find((r) => r.id === def.id);
      merged.push(override ? { ...def, ...override } : def);
    }
    for (const r of rows) {
      if (!deleted.includes(r.id) && !merged.some((m) => m.id === r.id)) {
        merged.push(r);
      }
    }
    return merged;
  },

  async saveImpactMetric(metric: ImpactMetric): Promise<ImpactMetric> {
    const dbPayload = {
      id: metric.id,
      number: Number(metric.number) || 0,
      suffix: metric.suffix || '',
      label: metric.label,
      detail: metric.detail || '',
      icon_name: metric.iconName || 'Award',
      display_order: parseInt(metric.id, 10) || 99,
      is_active: true,
    };

    const { error } = await Promise.race([
      supabase.from('impact_metrics').upsert(dbPayload),
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database request timed out. Please check your connection and retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to save impact metric to Supabase database.');
    }

    clearLocalDirty('impact_metrics');
    const deleted = getLocal<string[]>('deleted_impact_metrics', []).filter((id) => id !== metric.id);
    setLocal('deleted_impact_metrics', deleted);
    const localRows = getLocal<ImpactMetric[]>('impact_metrics', IMPACT_METRICS);
    const updated = localRows.some((m) => m.id === metric.id)
      ? localRows.map((m) => (m.id === metric.id ? metric : m))
      : [...localRows, metric];
    setLocal('impact_metrics', updated);
    return metric;
  },

  async deleteImpactMetric(id: string): Promise<boolean> {
    const { error } = await Promise.race([
      supabase.from('impact_metrics').delete().eq('id', id),
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database delete timed out. Please retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to delete impact metric from Supabase database.');
    }

    clearLocalDirty('impact_metrics');
    const deleted = Array.from(new Set([...getLocal<string[]>('deleted_impact_metrics', []), id]));
    setLocal('deleted_impact_metrics', deleted);
    const localRows = getLocal<ImpactMetric[]>('impact_metrics', IMPACT_METRICS);
    setLocal('impact_metrics', localRows.filter((m) => m.id !== id));
    return true;
  },

  async restoreDefaultImpactMetrics(): Promise<ImpactMetric[]> {
    const dbPayloads = IMPACT_METRICS.map((m, idx) => ({
      id: m.id,
      number: m.number,
      suffix: m.suffix || '',
      label: m.label,
      detail: m.detail || '',
      icon_name: m.iconName || 'Award',
      display_order: parseInt(m.id, 10) || idx + 1,
      is_active: true,
    }));

    const { error } = await Promise.race([
      supabase.from('impact_metrics').upsert(dbPayloads),
      new Promise<{ error: Error }>((resolve) =>
        setTimeout(
          () => resolve({ error: new Error('Database restore timed out. Please retry.') }),
          8000
        )
      ),
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to restore past impact metrics.');
    }

    clearLocalDirty('impact_metrics');
    setLocal('deleted_impact_metrics', []);
    const localRows = getLocal<ImpactMetric[]>('impact_metrics', IMPACT_METRICS);
    const customRows = localRows.filter((r) => !IMPACT_METRICS.some((d) => d.id === r.id));
    const restored = [...IMPACT_METRICS, ...customRows];
    setLocal('impact_metrics', restored);
    return restored;
  },

  // 9. CONTACT FORM SUBMISSIONS
  async submitContact(form: {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
  }): Promise<{ success: boolean; message: string }> {
    const newSubmission: ContactSubmission = {
      id: `sub-${Date.now()}`,
      ...form,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    try {
      const { error } = await supabase.from('contact_submissions').insert(newSubmission);
      if (error) throw error;
    } catch (err) {
      console.warn('Supabase contact submission insert failed, stored locally:', err);
    }

    const localSubs = getLocal<ContactSubmission[]>('contact_submissions', []);
    setLocal('contact_submissions', [newSubmission, ...localSubs]);
    return {
      success: true,
      message: 'Your message has been received! Our society team will contact you shortly.',
    };
  },

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    try {
      const { data, error } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setLocal('contact_submissions', data);
        return data as ContactSubmission[];
      }
    } catch {}
    return getLocal<ContactSubmission[]>('contact_submissions', []);
  },

  async updateSubmissionStatus(
    id: string,
    status: 'pending' | 'read' | 'resolved'
  ): Promise<void> {
    try {
      await supabase.from('contact_submissions').update({ status }).eq('id', id);
    } catch {}
    const existing = await this.getContactSubmissions();
    const updated = existing.map((s) => (s.id === id ? { ...s, status } : s));
    setLocal('contact_submissions', updated);
  },

  async deleteSubmission(id: string): Promise<void> {
    try {
      await supabase.from('contact_submissions').delete().eq('id', id);
    } catch {}
    const existing = await this.getContactSubmissions();
    const updated = existing.filter((s) => s.id !== id);
    setLocal('contact_submissions', updated);
  },

  // 10. MEDIA LIBRARY
  async getMediaLibrary(): Promise<MediaItem[]> {
    try {
      const { data, error } = await supabase
        .from('media_library')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        setLocal('media_library', data);
        return data as MediaItem[];
      }
    } catch {}
    return getLocal<MediaItem[]>('media_library', [
      {
        id: 'med-1',
        file_name: 'hero-old-age-home.png',
        secure_url: '/assets/backgrounds/hero-old-age-home.png',
        folder: 'prajwala/hero',
        created_at: new Date().toISOString(),
      },
      {
        id: 'med-2',
        file_name: 'hero-empowerment.png',
        secure_url: '/assets/backgrounds/hero-empowerment.png',
        folder: 'prajwala/hero',
        created_at: new Date().toISOString(),
      },
      {
        id: 'med-3',
        file_name: 'malabar-gold-diamonds.png',
        secure_url: '/assets/sponsors/malabar-gold-diamonds.png',
        folder: 'prajwala/sponsors',
        created_at: new Date().toISOString(),
      },
      {
        id: 'med-4',
        file_name: 'pcds-logo.png',
        secure_url: '/assets/logo/pcds-logo.png',
        folder: 'prajwala/logo',
        created_at: new Date().toISOString(),
      },
    ]);
  },

  async addMediaItem(item: Omit<MediaItem, 'id' | 'created_at'>): Promise<MediaItem> {
    const newItem: MediaItem = {
      id: `med-${Date.now()}`,
      ...item,
      created_at: new Date().toISOString(),
    };
    try {
      await supabase.from('media_library').insert(newItem);
    } catch {}
    const existing = await this.getMediaLibrary();
    setLocal('media_library', [newItem, ...existing]);
    return newItem;
  },

  async deleteMediaItem(id: string): Promise<void> {
    try {
      await supabase.from('media_library').delete().eq('id', id);
    } catch {}
    const existing = await this.getMediaLibrary();
    setLocal(
      'media_library',
      existing.filter((m) => m.id !== id)
    );
  },

  // 11. WEBSITE SETTINGS
  async getSettings(): Promise<typeof ORG_INFO> {
    if (!isLocalDirty('settings')) {
      try {
        const { data, error } = await supabase
          .from('website_settings')
          .select('*')
          .eq('key', 'org_info')
          .single();

        if (!error && data && data.value) {
          setLocal('settings', data.value);
          return data.value;
        }
      } catch {}
    }
    return getLocal('settings', ORG_INFO);
  },

  async saveSettings(settings: typeof ORG_INFO): Promise<void> {
    setLocal('settings', settings);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('pcds-settings-updated', { detail: settings }));
    }
    await runSupabaseWrite(
      'settings',
      supabase.from('website_settings').upsert({
        key: 'org_info',
        value: settings,
        updated_at: new Date().toISOString(),
      })
    );
  },

  // 12. ONE-CLICK DATABASE SEEDER (Seeds Supabase from pcdsData)
  async seedSupabase(): Promise<{ success: boolean; message: string; count: number }> {
    let inserted = 0;
    try {
      // 1. Hero slides
      for (const slide of INITIAL_HERO_SLIDES) {
        await supabase.from('hero_slides').upsert(slide);
        inserted++;
      }

      // 2. Activities
      for (let i = 0; i < ACTIVITIES.length; i++) {
        const act = ACTIVITIES[i];
        await supabase.from('activities').upsert({
          id: act.slug,
          slug: act.slug,
          title: act.title,
          short_title: act.shortTitle,
          category: act.category,
          summary: act.summary,
          full_description: act.fullDescription,
          image: act.image,
          gallery_images: act.galleryImages,
          highlights: act.highlights,
          metrics: act.metrics,
          display_order: i + 1,
          is_active: true,
        });
        inserted++;
      }

      // 3. Gallery
      for (let i = 0; i < GALLERY_ITEMS.length; i++) {
        const g = GALLERY_ITEMS[i];
        await supabase.from('gallery_items').upsert({
          id: g.id,
          title: g.title,
          category: g.category,
          image: g.image,
          caption: g.caption,
          display_order: i + 1,
          is_active: true,
        });
        inserted++;
      }

      // 4. Governing Body
      for (let i = 0; i < GOVERNING_BODY.length; i++) {
        const m = GOVERNING_BODY[i];
        await supabase.from('governing_body').upsert({
          id: `gov-${i + 1}`,
          position: m.position,
          responsibility: m.responsibility,
          display_order: i + 1,
          is_active: true,
        });
        inserted++;
      }

      // 5. Advisory Team
      for (let i = 0; i < ADVISORY_TEAM.length; i++) {
        const a = ADVISORY_TEAM[i];
        await supabase.from('advisory_team').upsert({
          id: `adv-${i + 1}`,
          name: a.name,
          designation: a.designation,
          role: a.role,
          responsibilities: a.responsibilities,
          clinic: a.clinic,
          image: a.image,
          display_order: i + 1,
          is_active: true,
        });
        inserted++;
      }

      // 6. Sponsors
      for (const sp of INITIAL_SPONSORS) {
        await supabase.from('sponsors_partners').upsert(sp);
        inserted++;
      }

      // 7. Impact Metrics
      for (let i = 0; i < IMPACT_METRICS.length; i++) {
        const im = IMPACT_METRICS[i];
        await supabase.from('impact_metrics').upsert({
          id: im.id,
          number: im.number,
          suffix: im.suffix,
          label: im.label,
          detail: im.detail,
          icon_name: im.iconName,
          display_order: i + 1,
          is_active: true,
        });
        inserted++;
      }

      // 8. Settings
      await supabase.from('website_settings').upsert({
        key: 'org_info',
        value: ORG_INFO,
        updated_at: new Date().toISOString(),
      });
      inserted++;

      return {
        success: true,
        message: `Successfully seeded ${inserted} records into Supabase PostgreSQL tables!`,
        count: inserted,
      };
    } catch (err: any) {
      return {
        success: false,
        message: `Seeding encountered error: ${err.message}. If tables do not exist yet, please run supabase/schema.sql in Supabase SQL Editor.`,
        count: inserted,
      };
    }
  },

  // 13. DYNAMIC SECTION CONTENTS (DRAFT / PUBLISHED / UNPUBLISHED / ARCHIVED WORKFLOW)
  async getSectionContents(): Promise<SectionContentRecord[]> {
    if (!isLocalDirty('section_contents')) {
      try {
        const { data, error } = await supabase
          .from('section_contents')
          .select('*')
          .order('display_order', { ascending: true });

        if (!error && data) {
          setLocal('section_contents', data);
          return data as SectionContentRecord[];
        }
      } catch {}
    }
    return getLocal<SectionContentRecord[]>('section_contents', []);
  },

  async getPublishedSectionContents(sectionSlug: string): Promise<SectionContentRecord[]> {
    const all = await this.getSectionContents();
    return all
      .filter(
        (item) =>
          item.section_slug === sectionSlug &&
          item.status === 'published' &&
          item.is_enabled === true
      )
      .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
      .map((item) =>
        item.published_snapshot
          ? ({ ...item, ...item.published_snapshot, status: 'published', is_enabled: true } as SectionContentRecord)
          : item
      );
  },

  async logContentAudit(entry: Omit<ContentAuditLog, 'id' | 'created_at'>): Promise<void> {
    const log: ContentAuditLog = {
      id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...entry,
      created_at: new Date().toISOString(),
    };
    const existing = getLocal<ContentAuditLog[]>('content_audit_logs', []);
    setLocal('content_audit_logs', [log, ...existing].slice(0, 100));
    try {
      await supabase.from('content_audit_logs').insert(log);
    } catch {}
  },

  async getContentAuditLogs(): Promise<ContentAuditLog[]> {
    try {
      const { data, error } = await supabase
        .from('content_audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (!error && data && data.length > 0) {
        return data as ContentAuditLog[];
      }
    } catch {}
    return getLocal<ContentAuditLog[]>('content_audit_logs', []);
  },

  async saveSectionDraft(
    record: Partial<SectionContentRecord> & { section_slug: string; section_name: string; title: string },
    actorEmail: string
  ): Promise<SectionContentRecord> {
    const existingList = await this.getSectionContents();
    const existing = record.id ? existingList.find((r) => r.id === record.id) : undefined;
    const now = new Date().toISOString();
    const id = record.id || `sec-cnt-${Date.now()}`;

    const nextStatus: ContentStatus = existing?.status === 'published' ? 'published' : 'draft';
    const payload: SectionContentRecord = {
      id,
      section_id: record.section_id || record.section_slug,
      section_name: record.section_name,
      section_slug: record.section_slug,
      title: record.title,
      subtitle: record.subtitle || '',
      description: record.description || '',
      image_url: record.image_url || '',
      cloudinary_public_id: record.cloudinary_public_id || '',
      image_alt: record.image_alt || record.title,
      gallery_urls: record.gallery_urls || [],
      button_text: record.button_text || '',
      button_url: record.button_url || '',
      seo_title: record.seo_title || '',
      seo_description: record.seo_description || '',
      content_data: record.content_data || {},
      published_snapshot: existing?.published_snapshot || null,
      status: nextStatus,
      is_enabled: record.is_enabled ?? true,
      display_order: record.display_order ?? existingList.length + 1,
      created_by: existing?.created_by || actorEmail,
      updated_by: actorEmail,
      published_at: existing?.published_at || null,
      created_at: existing?.created_at || now,
      updated_at: now,
    };

    try {
      const { error } = await supabase.from('section_contents').upsert(payload);
      if (error) markLocalDirty('section_contents');
      else clearLocalDirty('section_contents');
    } catch {
      markLocalDirty('section_contents');
    }

    const updated = existing
      ? existingList.map((r) => (r.id === id ? payload : r))
      : [payload, ...existingList];
    setLocal('section_contents', updated);
    await this.logContentAudit({
      content_id: id,
      section_slug: payload.section_slug,
      action: existing ? 'update_draft' : 'create_draft',
      actor_email: actorEmail,
      details: `Saved draft "${payload.title}"`,
    });
    return payload;
  },

  async updateSectionStatus(
    id: string,
    status: ContentStatus,
    actorEmail: string
  ): Promise<SectionContentRecord | null> {
    const list = await this.getSectionContents();
    const target = list.find((r) => r.id === id);
    if (!target) return null;

    const now = new Date().toISOString();
    const snapshot =
      status === 'published'
        ? {
            title: target.title,
            subtitle: target.subtitle,
            description: target.description,
            image_url: target.image_url,
            cloudinary_public_id: target.cloudinary_public_id,
            image_alt: target.image_alt,
            gallery_urls: target.gallery_urls,
            button_text: target.button_text,
            button_url: target.button_url,
            seo_title: target.seo_title,
            seo_description: target.seo_description,
            content_data: target.content_data,
          }
        : target.published_snapshot;

    const updatedRecord: SectionContentRecord = {
      ...target,
      status,
      published_snapshot: snapshot,
      published_at: status === 'published' ? now : target.published_at,
      updated_by: actorEmail,
      updated_at: now,
    };

    try {
      const { error } = await supabase.from('section_contents').upsert(updatedRecord);
      if (error) markLocalDirty('section_contents');
      else clearLocalDirty('section_contents');
    } catch {
      markLocalDirty('section_contents');
    }

    setLocal(
      'section_contents',
      list.map((r) => (r.id === id ? updatedRecord : r))
    );
    await this.logContentAudit({
      content_id: id,
      section_slug: target.section_slug,
      action: status,
      actor_email: actorEmail,
      details: `Changed status of "${target.title}" to ${status}`,
    });
    return updatedRecord;
  },

  async deleteSectionContent(id: string, actorEmail: string): Promise<boolean> {
    const list = await this.getSectionContents();
    const target = list.find((r) => r.id === id);
    try {
      const { error } = await supabase.from('section_contents').delete().eq('id', id);
      if (error) markLocalDirty('section_contents');
      else clearLocalDirty('section_contents');
    } catch {
      markLocalDirty('section_contents');
    }
    setLocal(
      'section_contents',
      list.filter((r) => r.id !== id)
    );
    if (target) {
      await this.logContentAudit({
        content_id: id,
        section_slug: target.section_slug,
        action: 'delete',
        actor_email: actorEmail,
        details: `Deleted "${target.title}"`,
      });
    }
    return true;
  },
};
