import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  Facebook,
  Heart,
  Home,
  ChevronRight,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
  Building2,
  Scale,
  Briefcase,
  HeartPulse,
  ShieldCheck,
  GraduationCap,
  Trees,
  Award,
  Users,
  Globe,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import {
  ADVISORY_TEAM,
  FUTURE_PLANS,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  ORG_INFO,
} from '../data/pcdsData';
import { PageBanner, ScrollReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { ContactSuccessModal, DonateModal, LightboxModal } from '../components/Modals';
import { PageRichSections } from '../components/PageRichSections';
import { CmsService } from '../lib/cmsDataService';

export const OngoingProjectsPage: React.FC = () => {
  const [donateOpen, setDonateOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const oldAgePhotos = [
    {
      id: 'oah-1',
      title: 'PCDS Old Age Home Meal Care',
      image: '/assets/pcds-real/old-age-home-checkup.png',
      category: 'Old Age Home',
      caption: 'Nutritious meals and compassionate daily elder care in Sangadi Gunta, Guntur.',
    },
    {
      id: 'oah-2',
      title: 'Senior Citizen Medical Checkups',
      image: '/assets/pcds-real/elderly-gathering-banner.png',
      category: 'Old Age Home',
      caption: 'Regular geriatric healthcare and clinical checkups by advisory medical team.',
    },
    {
      id: 'oah-3',
      title: 'Elder Companionship & Dignity',
      image: '/assets/pcds-real/elderly-meal-canopy.png',
      category: 'Old Age Home',
      caption: 'Emotional support, warmth, and respectful family atmosphere for resident seniors.',
    },
    {
      id: 'oah-4',
      title: 'Residential Care Since Inception',
      image: '/assets/pcds-real/hospital-patient-aid.png',
      category: 'Old Age Home',
      caption: 'Over 46+ senior citizens sheltered and supported since inception.',
    },
  ];

  return (
    <div>
      <PageBanner
        title="Current Major Programme (Ongoing Projects)"
        subtitle="PCDS is currently operating an Old Age Home in Guntur, providing shelter, nutritious food, clothing, healthcare, and emotional support."
        badge="Ongoing Project"
        breadcrumb={[{ label: 'Ongoing Projects' }]}
      />
      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-100">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-md aspect-[4/3] group border border-slate-200">
              <img
                src="/assets/pcds-real/old-age-home-checkup.png"
                alt="PCDS Old Age Home Guntur"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#078B3B] text-white text-xs font-bold">
              PCDS Old Age &amp; Persons with Disabilities Home
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#082F70]">
              Old Age Home Services &amp; Senior Citizen Care
            </h2>
            <p className="text-base text-[#14294A] leading-relaxed">
              PCDS is currently operating an Old Age Home, providing shelter, nutritious food, clothing, healthcare, emotional support, and a safe, dignified living environment for senior citizens in need.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F3F8FC] rounded-2xl p-4 border border-[#0753A6]/15">
                <div className="text-3xl font-extrabold text-[#082F70]">25</div>
                <div className="text-xs font-semibold text-[#63738B]">Senior Citizens Currently Residing</div>
              </div>
              <div className="bg-[#EDF8EF] rounded-2xl p-4 border border-[#078B3B]/20">
                <div className="text-3xl font-extrabold text-[#078B3B]">46+</div>
                <div className="text-xs font-semibold text-[#63738B]">Senior Citizens Supported Since Inception</div>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-[#14294A] pt-1">
              {[
                'Safe and dignified shelter at 70-13-1708, I.P.D. Colony, Sangadi Gunta Area, Guntur-522003',
                'Daily nutritious meals, clean clothing, and hygienic living spaces',
                'Regular medical check-ups supported by our voluntary Advisory Medical Team',
                'Emotional care, respect, and a warm sense of community belonging',
              ].map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#078B3B] shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setDonateOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D71920] hover:bg-[#b5141a] text-white font-semibold shadow-md cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Support Our Old Age Home</span>
            </button>
          </ScrollReveal>
        </div>

        {/* Old Age Home Authentic Photographs */}
        <div className="bg-white/95 rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-200/90 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg sm:text-xl font-bold text-[#082F70]">
              Life at PCDS Old Age Home
            </h3>
            <span className="text-xs font-semibold text-[#078B3B]">
              4 Authentic Photographs
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {oldAgePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm hover:shadow-lg transition-all cursor-pointer border border-slate-200 text-left"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082F70]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                  <span className="text-[11px] font-bold text-white line-clamp-1">{photo.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Guiding Healthcare & Medical Advisors for Old Age Home */}
        <ScrollReveal className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF8EF] text-[#078B3B] text-xs font-bold uppercase tracking-wider mb-2 border border-[#078B3B]/20">
                <ShieldCheck className="w-3.5 h-3.5 text-[#078B3B]" />
                PCDS Advisory Medical Support
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#082F70]">
                Healthcare &amp; Clinical Advisors Supporting Our Residents
              </h3>
            </div>
            <Link
              to="/organization/advisory-team"
              className="text-xs font-bold text-[#0753A6] hover:text-[#078B3B] flex items-center gap-1 shrink-0"
            >
              <span>View Full Advisory Board</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ADVISORY_TEAM.filter((m) =>
              ['Dr. SAHAN KUMAR Garu', 'RAFA LABS, R.Agraharam'].includes(m.name)
            ).map((member) => (
              <div
                key={member.name}
                className="group bg-white rounded-3xl p-6 shadow-md hover:shadow-xl border border-slate-200/90 hover:border-[#078B3B]/50 transition-all flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-[#EDF8EF] to-transparent rounded-bl-full pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-start gap-4 mb-4 relative z-10">
                    {member.image ? (
                      <div className="relative shrink-0">
                        <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden shadow-sm ring-2 ring-[#EDF8EF] border border-[#078B3B]/30 group-hover:border-[#078B3B] transition-all bg-slate-100">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#078B3B] text-white flex items-center justify-center shadow">
                          <CheckCircle2 className="w-3 h-3" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-[#EDF8EF] to-[#E3F2FD] text-[#078B3B] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-[#EDF8EF] border border-[#078B3B]/20">
                        <Users className="w-7 h-7" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#EDF8EF] to-[#E3F2FD] text-[#078B3B] text-[10px] font-extrabold uppercase tracking-wide border border-[#078B3B]/20">
                        {member.role}
                      </span>
                      <h4 className="text-base sm:text-lg font-black text-[#082F70] leading-snug group-hover:text-[#0753A6] transition-colors">
                        {member.name}
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-[#0753A6] leading-relaxed mb-3">
                    {member.designation}
                  </p>

                  {member.clinic && (
                    <div className="mb-3 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#F3F8FC] to-[#EDF8EF] border border-[#078B3B]/15 text-xs font-bold text-[#082F70] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#078B3B] shrink-0" />
                      <span className="truncate">{member.clinic}</span>
                    </div>
                  )}

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-[#14294A] leading-relaxed mb-3">
                    <div className="font-bold text-[#082F70] text-[10px] uppercase tracking-wider mb-1 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#078B3B]" />
                      Key Guidance &amp; Support:
                    </div>
                    {member.responsibilities}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1 text-[#078B3B] font-bold">
                    <Sparkles className="w-3 h-3 text-[#36A852]" />
                    Voluntary Medical Advisor
                  </span>
                  <span className="text-slate-400">PCDS Guntur</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
      <PageRichSections />
      <DonateModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
      {lightboxIndex !== null && (
        <LightboxModal
          items={oldAgePhotos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(i) => setLightboxIndex(i)}
        />
      )}
    </div>
  );
};

const PLAN_ICONS: Record<string, React.ReactNode> = {
  '01': <Home className="w-6 h-6 text-[#078B3B]" />,
  '02': <Scale className="w-6 h-6 text-[#078B3B]" />,
  '03': <Briefcase className="w-6 h-6 text-[#078B3B]" />,
  '04': <Heart className="w-6 h-6 text-[#078B3B]" />,
  '05': <HeartPulse className="w-6 h-6 text-[#078B3B]" />,
  '06': <ShieldCheck className="w-6 h-6 text-[#078B3B]" />,
  '07': <GraduationCap className="w-6 h-6 text-[#078B3B]" />,
  '08': <Trees className="w-6 h-6 text-[#078B3B]" />,
  '09': <Award className="w-6 h-6 text-[#078B3B]" />,
  '10': <Users className="w-6 h-6 text-[#078B3B]" />,
};

export const FuturePlansPage: React.FC = () => (
  <div>
    <PageBanner
      title="Future Plans"
      subtitle="Prajwala Community Development Society (PCDS) is committed to expanding its services and creating a greater social impact through 10 strategic future initiatives."
      badge="9. Future Plans"
      breadcrumb={[{ label: 'Future Plans' }]}
    />
    <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Official Header Quote */}
      <ScrollReveal className="text-center max-w-4xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#082F70] text-white text-xs font-bold uppercase tracking-wider mb-3">
          9. 🌍 FUTURE PLANS
        </span>
        <blockquote className="text-base sm:text-lg font-bold text-[#082F70] leading-relaxed bg-[#EDF8EF]/70 p-6 rounded-3xl border border-[#078B3B]/20">
          “Prajwala Community Development Society (PCDS) is committed to expanding its services and creating a greater social impact through the following future initiatives:”
        </blockquote>
      </ScrollReveal>

      {/* Pictorial Chevron Ribbon List Matching image copy 48 */}
      <div className="space-y-4">
        {FUTURE_PLANS.map((plan, idx) => (
          <ScrollReveal key={plan.number}>
            <div className="group bg-white rounded-3xl p-4 sm:p-6 shadow-md hover:shadow-xl border border-slate-200/90 hover:border-[#078B3B]/50 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 hover:-translate-y-0.5">
              {/* Left Ribbon / Badge with Icon and Chevron Number */}
              <div className="flex items-center gap-3 shrink-0">
                {/* Circular Icon Container */}
                <div className="w-14 h-14 rounded-full bg-[#EDF8EF] ring-4 ring-[#EDF8EF]/60 border-2 border-[#078B3B]/30 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  {PLAN_ICONS[plan.number] || <Globe className="w-6 h-6 text-[#078B3B]" />}
                </div>

                {/* Chevron Badge */}
                <div
                  className={`relative flex items-center justify-center px-4 py-2 text-white font-black text-lg tracking-wider rounded-xl shadow-md min-w-[56px] ${
                    idx % 2 === 0
                      ? 'bg-gradient-to-r from-[#082F70] to-[#0753A6]'
                      : 'bg-gradient-to-r from-[#078B3B] to-[#36A852]'
                  }`}
                >
                  <span>{plan.number}</span>
                </div>
              </div>

              {/* Right Content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-extrabold text-[#078B3B] group-hover:text-[#082F70] transition-colors leading-snug">
                  {plan.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#14294A] leading-relaxed">
                  {plan.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
    <PageRichSections />
  </div>
);

export const GalleryPage: React.FC = () => {
  const [galleryItems, setGalleryItems] = useState<typeof GALLERY_ITEMS>([]);
  const [loadingGallery, setLoadingGallery] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const load = () => {
      CmsService.getGalleryItems()
        .then((items) => {
          setGalleryItems(items);
        })
        .catch(() => {})
        .finally(() => setLoadingGallery(false));
    };
    load();
    const unsub = CmsService.subscribeToCmsChanges(load);
    window.addEventListener('pcds-cms-updated', load);
    window.addEventListener('storage', load);
    return () => {
      unsub();
      window.removeEventListener('pcds-cms-updated', load);
      window.removeEventListener('storage', load);
    };
  }, []);

  const categories = useMemo(() => {
    const dynamic = Array.from(new Set(galleryItems.map((g) => g.category)));
    const combined = Array.from(new Set([...GALLERY_CATEGORIES.slice(1), ...dynamic]));
    return ['All', ...combined];
  }, [galleryItems]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((g) => g.category === selectedCategory);
  }, [selectedCategory, galleryItems]);

  return (
    <div>
      <PageBanner
        title="Gallery"
        subtitle="Explore our initiatives across Old Age Home care, hair donation, medical camps, blood donation, women empowerment, child protection, and COVID-19 relief."
        badge="Moments of Change"
        breadcrumb={[{ label: 'Gallery' }]}
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#082F70] text-white shadow-md'
                  : 'bg-white text-[#14294A] border border-slate-200 hover:border-[#078B3B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grand, crystal-clear gallery photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="group relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="w-full h-full text-left cursor-pointer block relative focus:outline-none"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading={idx < 9 ? 'eager' : 'lazy'}
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.retried) {
                      img.dataset.retried = '1';
                      setTimeout(() => {
                        const sep = item.image.includes('?') ? '&' : '?';
                        img.src = `${item.image}${sep}r=${Date.now()}`;
                      }, 400);
                    }
                  }}
                  className="w-full h-full object-cover contrast-[1.03] saturate-[1.04] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#082F70]/85 via-[#082F70]/25 to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white pointer-events-none">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#078B3B] text-[11px] font-semibold mb-1 shadow-sm">
                    {item.category}
                  </span>
                  <div className="font-bold text-base line-clamp-1 drop-shadow-xs">{item.title}</div>
                  <div className="text-xs text-white/90 line-clamp-1">{item.caption}</div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </section>

      <PageRichSections />
      <LightboxModal
        items={filtered}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(i) => setLightboxIndex(i)}
      />
    </div>
  );
};

export const DonatePage: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [settings, setSettings] = useState(ORG_INFO);

  useEffect(() => {
    const load = () => {
      CmsService.getSettings()
        .then((data) => {
          if (data) setSettings({ ...ORG_INFO, ...data, bank: { ...ORG_INFO.bank, ...(data.bank || {}) } });
        })
        .catch(() => {});
    };
    load();
    const unsubRealtime = CmsService.subscribeToCmsChanges(load);
    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) setSettings({ ...ORG_INFO, ...detail, bank: { ...ORG_INFO.bank, ...(detail.bank || {}) } });
      else load();
    };
    window.addEventListener('pcds-settings-updated', onUpdated);
    window.addEventListener('storage', load);
    return () => {
      unsubRealtime();
      window.removeEventListener('pcds-settings-updated', onUpdated);
      window.removeEventListener('storage', load);
    };
  }, []);

  const copy = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div>
      <PageBanner
        title="Donate Now"
        subtitle="Your Support Can Transform Lives and Build a Better Tomorrow. Contributions are eligible under 12A & 80G."
        badge="Official Bank & BHIM UPI"
        breadcrumb={[{ label: 'Donate Now' }]}
      />
      <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <ScrollReveal direction="left">
            <div className="h-full bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col items-center text-center justify-center">
              <img
                src="/assets/donation/donation-qr.png"
                alt="Official BHIM UPI QR Code for Prajwala Community Development Society"
                className="w-64 h-auto rounded-2xl shadow-md border border-slate-200 p-2 bg-white"
              />
              <p className="mt-4 text-sm font-bold text-[#082F70]">Scan &amp; Support Our Mission</p>
              <div className="mt-2 inline-flex items-center gap-2 bg-[#F3F8FC] px-4 py-2 rounded-xl border border-[#0753A6]/20">
                <span className="font-mono font-bold text-sm text-[#14294A]">{settings.bank.upiId}</span>
                <button
                  onClick={() => copy(settings.bank.upiId, 'upi')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#078B3B] cursor-pointer"
                >
                  {copied === 'upi' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied === 'upi' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="h-full bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-5">
              <div className="flex items-center gap-2.5 text-[#082F70] font-bold text-xl">
                <Building2 className="w-6 h-6 text-[#078B3B]" />
                <span>Verified Bank Account Details</span>
              </div>

              <div className="space-y-4 bg-[#EDF8EF]/65 rounded-2xl p-5 border border-[#078B3B]/20 text-sm">
                <div>
                  <div className="text-xs text-[#63738B]">Account Name</div>
                  <div className="font-bold text-[#082F70]">{settings.bank.accountName}</div>
                </div>
                <div>
                  <div className="text-xs text-[#63738B]">Bank Name</div>
                  <div className="font-bold text-[#14294A]">{settings.bank.bankName}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#63738B]">Account Number</div>
                    <div className="font-mono font-bold text-base text-[#082F70]">{settings.bank.accountNo}</div>
                  </div>
                  <button
                    onClick={() => copy(settings.bank.accountNo, 'acc')}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#078B3B] cursor-pointer"
                  >
                    {copied === 'acc' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#63738B]">IFSC Code</div>
                    <div className="font-mono font-bold text-base text-[#082F70]">{settings.bank.ifsc}</div>
                  </div>
                  <button
                    onClick={() => copy(settings.bank.ifsc, 'ifsc')}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#078B3B] cursor-pointer"
                  >
                    {copied === 'ifsc' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div>
                  <div className="text-xs text-[#63738B]">Branch</div>
                  <div className="font-bold text-[#14294A]">{settings.bank.branch}</div>
                </div>
              </div>

              <p className="text-xs text-[#63738B] leading-relaxed">
                PAN: <span className="font-mono font-semibold text-[#14294A]">AAJAP2309P</span> • 12A:{' '}
                <span className="font-mono font-semibold text-[#14294A]">AAJAP2309P25HY01</span> • 80G:{' '}
                <span className="font-mono font-semibold text-[#14294A]">AAJAP2309P25HY02</span>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
      <PageRichSections />
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [settings, setSettings] = useState(ORG_INFO);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Volunteering / CSR / Donation / General',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<{
    name: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    const load = () => {
      CmsService.getSettings()
        .then((data) => {
          if (data) setSettings({ ...ORG_INFO, ...data });
        })
        .catch(() => {});
    };
    load();
    const unsubRealtime = CmsService.subscribeToCmsChanges(load);
    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) setSettings({ ...ORG_INFO, ...detail });
      else load();
    };
    window.addEventListener('pcds-settings-updated', onUpdated);
    window.addEventListener('storage', load);
    return () => {
      unsubRealtime();
      window.removeEventListener('pcds-settings-updated', onUpdated);
      window.removeEventListener('storage', load);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      await CmsService.submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject,
        message: form.message.trim(),
      });
    } catch {}

    const text = `Hello PCDS Guntur,%0A*Name:* ${encodeURIComponent(form.name.trim())}%0A*Email:* ${encodeURIComponent(form.email.trim())}%0A*Phone:* ${encodeURIComponent(form.phone.trim() || 'Not provided')}%0A*Subject:* ${encodeURIComponent(form.subject)}%0A*Message:* ${encodeURIComponent(form.message.trim())}`;
    const whatsappUrl = `https://wa.me/919502046096?text=${text}`;
    const mailtoUrl = `mailto:${ORG_INFO.email}?subject=${encodeURIComponent(
      `[PCDS Website] ${form.subject} - ${form.name.trim()}`
    )}&body=${encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nPhone: ${form.phone.trim() || 'Not provided'}\nSubject: ${form.subject}\n\nMessage:\n${form.message.trim()}`
    )}`;

    setTimeout(() => {
      setSubmitting(false);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmission({ name: form.name.trim(), whatsappUrl, mailtoUrl });
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: 'Volunteering / CSR / Donation / General',
        message: '',
      });
    }, 400);
  };

  return (
    <div>
      {/* Clean Single-Layer Contact Header matching image copy 34.png (zero double text) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#082F70] via-[#0753A6] to-[#078B3B] text-white py-14 md:py-20 shadow-lg">
        {/* Right-side clean teamwork hands photo only */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-1/2 pointer-events-none">
          <img
            src="/assets/sections/contact-hands.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0753A6] via-[#0753A6]/40 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-white/85 mb-4">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-white">
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/60" />
            <span className="font-semibold text-white">Contact Us</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#078B3B] border border-white/25 text-xs font-bold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Contact{' '}
            <span className="text-[#36A852] underline decoration-[#FFE082] decoration-4 underline-offset-4">
              Us
            </span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/95 max-w-xl leading-relaxed">
            Reach out to Prajwala Community Development Society (PCDS), Guntur for volunteering, CSR partnerships, donations, or community support.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <ScrollReveal direction="left" className="lg:col-span-6">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden h-full">
            <div className="bg-gradient-to-r from-[#082F70] to-[#078B3B] text-white px-6 py-4 font-bold text-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#FFE082]" />
              <span>Registered Office &amp; Contact Details</span>
            </div>
            <div className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5">
                <img
                  src="/assets/sections/contact-building.png"
                  alt="Prajwala Community Development Society Building"
                  className="w-full rounded-2xl shadow-md border border-slate-100 object-cover aspect-square"
                />
              </div>

              <div className="sm:col-span-7 space-y-4 text-sm text-[#14294A]">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#EDF8EF] text-[#078B3B] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[#082F70]">Address</div>
                    <div className="text-xs sm:text-sm leading-relaxed">{settings.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#F3F8FC] text-[#0753A6] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[#082F70]">Phone Numbers</div>
                    <div className="space-y-1 mt-0.5">
                      <div>
                        <span className="text-xs text-slate-500 font-semibold mr-1.5">Office / Landline:</span>
                        <a href={`tel:${settings.landline.replace(/\s+/g, '')}`} className="hover:text-[#078B3B] font-bold text-[#082F70]">
                          {settings.landline}
                        </a>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 font-semibold mr-1.5">Mobile / Helpline:</span>
                        <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-[#078B3B] font-bold text-[#082F70]">
                          {settings.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#EDF8EF] text-[#078B3B] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-bold text-[#082F70]">Email</div>
                    <a href={`mailto:${settings.email}`} className="hover:text-[#078B3B] font-bold break-all">
                      {settings.email}
                    </a>
                  </div>
                </div>

                {/* Direct WhatsApp Integration Button */}
                <a
                  href={`https://wa.me/${settings.phone.replace(/[^0-9]/g, '')}?text=Hello%20PCDS%2C%20I%20would%20like%20to%20inquire%20about...`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-full bg-[#078B3B] hover:bg-[#066d2e] text-white text-sm font-bold shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden h-full"
            noValidate
          >
            <div className="bg-gradient-to-r from-[#082F70] to-[#078B3B] text-white px-6 py-4 font-bold text-lg flex items-center gap-2">
              <Send className="w-5 h-5 text-[#FFE082]" />
              <span>Send Us a Message</span>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#D71920]">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#082F70] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#078B3B] focus:outline-none text-sm bg-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#082F70] mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#078B3B] focus:outline-none text-sm bg-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#082F70] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#078B3B] focus:outline-none text-sm bg-white"
                    placeholder="+91 ..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#082F70] mb-1">Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#078B3B] focus:outline-none text-sm bg-white"
                  >
                    <option>Volunteering / CSR / Donation / General</option>
                    <option>Old Age Home Support</option>
                    <option>Hair Donation / Medical Camp</option>
                    <option>Women Empowerment &amp; Self-Defence</option>
                    <option>CSR Partnership</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#082F70] mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#078B3B] focus:outline-none text-sm bg-white"
                  placeholder="How would you like to connect with PCDS?"
                />
              </div>
              <div className="text-center pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#078B3B] to-[#36A852] hover:from-[#082F70] hover:to-[#0753A6] text-white text-sm font-bold shadow-lg transition-all cursor-pointer disabled:opacity-75"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message →</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </ScrollReveal>
      </section>

      {/* Interactive Google Map Section with Exact Location */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-6 sm:p-8 bg-gradient-to-r from-[#082F70] via-[#0753A6] to-[#078B3B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider mb-2">
                PCDS Headquarters &amp; Old Age Home Location
              </span>
              <h2 className="text-xl sm:text-2xl font-black">
                Visit Us at Sangadigunta, Guntur
              </h2>
              <p className="text-xs sm:text-sm text-white/90 max-w-2xl mt-1">
                OLD-AGE HOME, PRAJWALA COMMUNITY DEVELOPMENT SOCIETY, Sri Vasavi Heights, 70-13-1708, 2nd Ln, beside Guntur, I.P.D Colony, Area, Sangadigunta, Guntur, Andhra Pradesh 522003, India
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=16.2854,80.4495+(OLD-AGE+HOME+PRAJWALA+COMMUNITY+DEVELOPMENT+SOCIETY+Sri+Vasavi+Heights+70-13-1708+2nd+Ln+Sangadigunta+Guntur)"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#EDF8EF] text-[#082F70] hover:text-[#078B3B] font-extrabold text-sm shadow-md transition-all shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#078B3B]" />
              <span>Open in Google Maps ↗</span>
            </a>
          </div>

          <div className="w-full h-[450px] sm:h-[500px] md:h-[560px] bg-slate-100 relative">
            {/* Exact Location Floating Badge on Map */}
            <div className="absolute top-4 left-4 right-4 sm:right-auto z-10 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-3.5 shadow-xl border border-slate-200/90 flex items-center justify-between gap-3 max-w-md">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#D71920]/10 text-[#D71920] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 fill-[#D71920]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-black text-[#082F70] truncate">
                    PCDS Old Age Home (Exact Location)
                  </div>
                  <div className="text-[11px] text-[#63738B] truncate">
                    Sri Vasavi Heights, 2nd Ln, Sangadigunta, Guntur
                  </div>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=16.2854,80.4495+(Prajwala+Community+Development+Society+Old+Age+Home)"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-[#078B3B] hover:bg-[#082F70] text-white text-[11px] font-bold shrink-0 shadow transition-colors flex items-center gap-1"
              >
                <span>Navigate</span>
                <span>↗</span>
              </a>
            </div>

            <iframe
              title="Prajwala Community Development Society Official Location"
              src="https://maps.google.com/maps?q=16.2854,80.4495+(Prajwala+Community+Development+Society+-+Old+Age+Home,+Sri+Vasavi+Heights,+2nd+Ln,+Sangadigunta,+Guntur)&t=&z=17&ie=UTF8&iwloc=B&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>
      </section>

      <PageRichSections />
      <ContactSuccessModal
        isOpen={submission !== null}
        name={submission?.name}
        whatsappUrl={submission?.whatsappUrl}
        mailtoUrl={submission?.mailtoUrl}
        onClose={() => setSubmission(null)}
      />
    </div>
  );
};

