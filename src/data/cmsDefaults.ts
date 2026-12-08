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
