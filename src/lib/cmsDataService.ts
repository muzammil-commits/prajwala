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
import {
  INITIAL_HERO_SLIDES,
  INITIAL_SPONSORS,
  HeroSlideRecord,
  SponsorRecord,
  ContactSubmission,
  MediaItem,
} from '../data/cmsDefaults';
import { getAdminAuthHeaders } from './mediaUpload';

export {
  INITIAL_HERO_SLIDES,
  INITIAL_SPONSORS,
  type HeroSlideRecord,
  type SponsorRecord,
  type ContactSubmission,
  type MediaItem,
};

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
  media_id?: string;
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

function emitCmsUpdated(key: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('pcds-cms-updated', { detail: { key } }));
    try {
      const bc = new BroadcastChannel('pcds-cms-sync');
      bc.postMessage({ key, ts: Date.now() });
      bc.close();
    } catch {}
  }
}

async function apiGet<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: {
        ...getAdminAuthHeaders(),
      },
      credentials: 'include',
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

async function apiMutate<T>(
  url: string,
  method: 'POST' | 'PATCH' | 'DELETE',
  body?: unknown
): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...getAdminAuthHeaders(),
    },
    credentials: 'include',
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || data?.message || `Request failed (${res.status})`);
  }
  return data as T;
}

export const CmsService = {
  // 1. HERO SLIDES
  async getHeroSlides(): Promise<HeroSlideRecord[]> {
    const all = await this.getAllHeroSlides();
    return all.filter((s) => s.is_active);
  },

  async getAllHeroSlides(): Promise<HeroSlideRecord[]> {
    return apiGet<HeroSlideRecord[]>('/api/cms/hero', INITIAL_HERO_SLIDES);
  },

  async saveHeroSlide(slide: Partial<HeroSlideRecord>): Promise<HeroSlideRecord> {
    const saved = await apiMutate<HeroSlideRecord>('/api/cms/hero', 'POST', slide);
    emitCmsUpdated('hero_slides');
    return saved;
  },

  async deleteHeroSlide(id: string): Promise<boolean> {
    await apiMutate('/api/cms/hero/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('hero_slides');
    return true;
  },

  // 2. MAJOR ACTIVITIES
  async getActivities(): Promise<ActivityItem[]> {
    return apiGet<ActivityItem[]>('/api/cms/activities', ACTIVITIES);
  },

  async saveActivity(activity: ActivityItem): Promise<ActivityItem> {
    const saved = await apiMutate<ActivityItem>('/api/cms/activities', 'POST', activity);
    emitCmsUpdated('activities');
    return saved;
  },

  async deleteActivity(slug: string): Promise<boolean> {
    await apiMutate('/api/cms/activities/' + encodeURIComponent(slug), 'DELETE');
    emitCmsUpdated('activities');
    return true;
  },

  // 3. GALLERY ITEMS (MySQL + Prisma Single Source of Truth — zero mock fallback)
  async getGalleryData(): Promise<{ totalCount: number; items: GalleryItem[] }> {
    const res = await fetch('/api/gallery', {
      cache: 'no-store',
      headers: {
        ...getAdminAuthHeaders(),
      },
      credentials: 'include',
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch gallery from MySQL (${res.status})`);
    }
    const data = (await res.json()) as { totalCount: number; items: GalleryItem[] };
    return {
      totalCount: typeof data.totalCount === 'number' ? data.totalCount : data.items.length,
      items: Array.isArray(data.items) ? data.items : [],
    };
  },

  async getGalleryItems(): Promise<GalleryItem[]> {
    const { items } = await this.getGalleryData();
    return items;
  },

  async syncLocalGalleryToCloud(): Promise<number> {
    return 0;
  },

  async createGalleryWithFile(formData: FormData): Promise<GalleryItem> {
    const res = await fetch('/api/gallery', {
      method: 'POST',
      headers: {
        ...getAdminAuthHeaders(),
      },
      credentials: 'include',
      cache: 'no-store',
      body: formData,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.item) {
      throw new Error(data?.error || `Failed to upload & save photo (${res.status})`);
    }
    emitCmsUpdated('gallery_items');
    return data.item as GalleryItem;
  },

  async updateGalleryWithFile(id: string, formData: FormData): Promise<GalleryItem> {
    const res = await fetch('/api/gallery/' + encodeURIComponent(id), {
      method: 'PATCH',
      headers: {
        ...getAdminAuthHeaders(),
      },
      credentials: 'include',
      cache: 'no-store',
      body: formData,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.item) {
      throw new Error(data?.error || `Failed to update gallery item (${res.status})`);
    }
    emitCmsUpdated('gallery_items');
    return data.item as GalleryItem;
  },

  async saveGalleryItem(item: GalleryItem): Promise<GalleryItem> {
    const saved = await apiMutate<GalleryItem>('/api/cms/gallery', 'POST', item);
    emitCmsUpdated('gallery_items');
    return saved;
  },

  async deleteGalleryItem(id: string): Promise<boolean> {
    await apiMutate('/api/gallery/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('gallery_items');
    return true;
  },

  // 4. GOVERNING BODY
  async getGoverningBody(): Promise<GoverningBodyMember[]> {
    return apiGet<GoverningBodyMember[]>('/api/cms/governing-body', GOVERNING_BODY);
  },

  async saveGoverningBodyMember(member: GoverningBodyMember): Promise<GoverningBodyMember> {
    const saved = await apiMutate<GoverningBodyMember>('/api/cms/governing-body', 'POST', member);
    emitCmsUpdated('governing_body');
    return saved;
  },

  async deleteGoverningBodyMember(id: string): Promise<boolean> {
    await apiMutate('/api/cms/governing-body/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('governing_body');
    return true;
  },

  // 5. IMPLEMENTATION TEAM
  async getImplementationTeam(): Promise<any[]> {
    return apiGet<any[]>('/api/cms/implementation-team', IMPLEMENTATION_TEAM);
  },

  async saveImplementationTeamMember(member: any): Promise<any> {
    const saved = await apiMutate('/api/cms/implementation-team', 'POST', member);
    emitCmsUpdated('implementation_team');
    return saved;
  },

  async deleteImplementationTeamMember(id: string): Promise<boolean> {
    await apiMutate('/api/cms/implementation-team/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('implementation_team');
    return true;
  },

  // 6. ADVISORY TEAM
  async getAdvisoryTeam(): Promise<AdvisoryMember[]> {
    return apiGet<AdvisoryMember[]>('/api/cms/advisory-team', ADVISORY_TEAM);
  },

  async saveAdvisoryMember(member: AdvisoryMember): Promise<AdvisoryMember> {
    const saved = await apiMutate<AdvisoryMember>('/api/cms/advisory-team', 'POST', member);
    emitCmsUpdated('advisory_team');
    return saved;
  },

  async deleteAdvisoryMember(id: string): Promise<boolean> {
    await apiMutate('/api/cms/advisory-team/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('advisory_team');
    return true;
  },

  // 7. PARTNERS & SPONSORS
  async getSponsors(): Promise<SponsorRecord[]> {
    return apiGet<SponsorRecord[]>('/api/cms/sponsors', INITIAL_SPONSORS);
  },

  async saveSponsor(sponsor: SponsorRecord): Promise<SponsorRecord> {
    const saved = await apiMutate<SponsorRecord>('/api/cms/sponsors', 'POST', sponsor);
    emitCmsUpdated('sponsors');
    return saved;
  },

  async deleteSponsor(id: string): Promise<boolean> {
    await apiMutate('/api/cms/sponsors/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('sponsors');
    return true;
  },

  // 8. IMPACT METRICS
  async getImpactMetrics(): Promise<ImpactMetric[]> {
    return apiGet<ImpactMetric[]>('/api/cms/impact-metrics', IMPACT_METRICS);
  },

  async saveImpactMetric(metric: ImpactMetric): Promise<ImpactMetric> {
    const saved = await apiMutate<ImpactMetric>('/api/cms/impact-metrics', 'POST', metric);
    emitCmsUpdated('impact_metrics');
    return saved;
  },

  async deleteImpactMetric(id: string): Promise<boolean> {
    await apiMutate('/api/cms/impact-metrics/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('impact_metrics');
    return true;
  },

  async restoreDefaultImpactMetrics(): Promise<ImpactMetric[]> {
    const restored = await apiMutate<ImpactMetric[]>('/api/cms/impact-metrics/restore', 'POST', {});
    emitCmsUpdated('impact_metrics');
    return restored;
  },

  // 9. WEBSITE SETTINGS
  async getSettings(): Promise<{
    orgInfo: typeof ORG_INFO;
    aboutText: typeof ABOUT_TEXT;
    visionMissionValues: typeof VISION_MISSION_VALUES;
    objectives: typeof OBJECTIVES;
    socialLinks?: typeof ORG_INFO.socialLinks;
    bank?: typeof ORG_INFO.bank;
  }> {
    return apiGet('/api/cms/settings', {
      orgInfo: ORG_INFO,
      aboutText: ABOUT_TEXT,
      visionMissionValues: VISION_MISSION_VALUES,
      objectives: OBJECTIVES,
      socialLinks: ORG_INFO.socialLinks,
      bank: ORG_INFO.bank,
    });
  },

  async saveSettings(keyOrObj: string | Record<string, any>, value?: any): Promise<boolean> {
    if (typeof keyOrObj === 'string') {
      await apiMutate('/api/cms/settings', 'POST', { key: keyOrObj, value });
    } else {
      for (const [k, v] of Object.entries(keyOrObj)) {
        await apiMutate('/api/cms/settings', 'POST', { key: k, value: v });
      }
    }
    emitCmsUpdated('website_settings');
    return true;
  },

  // 10. CONTACT SUBMISSIONS
  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return apiGet<ContactSubmission[]>('/api/cms/submissions', []);
  },

  async submitContact(form: {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
  }): Promise<ContactSubmission> {
    const saved = await apiMutate<ContactSubmission>('/api/cms/submissions', 'POST', form);
    emitCmsUpdated('contact_submissions');
    return saved;
  },

  async updateSubmissionStatus(
    id: string,
    status: 'pending' | 'read' | 'resolved'
  ): Promise<boolean> {
    await apiMutate('/api/cms/submissions/' + encodeURIComponent(id), 'PATCH', { status });
    emitCmsUpdated('contact_submissions');
    return true;
  },

  async deleteSubmission(id: string): Promise<boolean> {
    await apiMutate('/api/cms/submissions/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('contact_submissions');
    return true;
  },

  // 11. MEDIA LIBRARY
  async getMediaLibrary(): Promise<MediaItem[]> {
    return apiGet<MediaItem[]>('/api/media', []);
  },

  async addMediaItem(
    item: Omit<MediaItem, 'id' | 'created_at'> & Partial<Pick<MediaItem, 'id' | 'created_at'>>
  ): Promise<MediaItem> {
    emitCmsUpdated('media_library');
    return {
      id: item.id || item.public_id || `media-${Date.now()}`,
      created_at: item.created_at || new Date().toISOString(),
      ...item,
    };
  },

  async deleteMediaItem(id: string): Promise<boolean> {
    await apiMutate('/api/media/' + encodeURIComponent(id), 'DELETE');
    emitCmsUpdated('media_library');
    return true;
  },

  // 12. SECTION CONTENTS (Legacy compatibility)
  async getSectionContents(): Promise<SectionContentRecord[]> {
    return [];
  },

  async saveSectionDraft(
    section: Partial<SectionContentRecord>,
    _actorEmail?: string
  ): Promise<SectionContentRecord> {
    return section as SectionContentRecord;
  },

  async updateSectionStatus(
    _id: string,
    _status: ContentStatus,
    _actorEmail?: string
  ): Promise<boolean> {
    return true;
  },

  async deleteSectionContent(_id: string, _actorEmail?: string): Promise<boolean> {
    return true;
  },

  async getContentAuditLogs(): Promise<ContentAuditLog[]> {
    return [];
  },

  // 13. SEED & HEALTH
  async checkDatabaseHealth(): Promise<{ ok: boolean; message: string; counts?: Record<string, number> }> {
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      return await res.json();
    } catch (err: any) {
      return { ok: false, message: err?.message || 'Unable to reach API server.' };
    }
  },

  async seedDatabase(dryRun = false): Promise<{ success: boolean; message: string }> {
    return apiMutate('/api/cms/seed', 'POST', { dryRun });
  },

  // 14. CROSS-TAB / FOCUS LIVE SYNC (MySQL + BroadcastChannel)
  subscribeToCmsChanges(onUpdate: () => void): () => void {
    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel('pcds-cms-sync');
      bc.onmessage = () => onUpdate();
    } catch {}

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') onUpdate();
    };
    window.addEventListener('focus', onUpdate);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (bc) bc.close();
      window.removeEventListener('focus', onUpdate);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  },
};
