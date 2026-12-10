export interface ActivityItem {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  fullDescription: string[];
  image: string;
  galleryImages?: string[];
  category: string;
  highlights?: string[];
  metrics?: { label: string; value: string }[];
}

export interface ImpactMetric {
  id: string;
  number: number;
  suffix: string;
  label: string;
  detail: string;
  iconName: string;
}

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  presenter: string;
  description: string;
}

export interface FuturePlanItem {
  number: string;
  title: string;
  description: string;
}

export interface AdvisoryMember {
  name: string;
  designation: string;
  role: string;
  responsibilities: string;
  image?: string;
  clinic?: string;
}

export interface GoverningBodyMember {
  id?: string;
  position: string;
  responsibility: string;
}

export interface FounderInfo {
  name: string;
  qualification: string;
  designation: string;
  image: string;
  quote: string;
  message: string[];
  achievements: { label: string; value: string }[];
}

export const ORG_INFO = {
  name: 'Prajwala Community Development Society',
  shortName: 'PCDS',
  city: 'Guntur',
  state: 'Andhra Pradesh, India',
  tagline: 'Serving Humanity with Compassion, Dignity & Hope',
  motto: 'SERVE â€¢ EMPOWER â€¢ TRANSFORM',
  heroHeadline: 'Together for a Better Tomorrow',
  heroDescription:
    'A non-profit organization committed to improving the quality of life of underprivileged communities through sustainable social development initiatives.',
  establishedDate: '03 August 2019',
  regNumber: '240/2019',
  address:
    'OLD-AGE HOME, PRAJWALA COMMUNITY DEVELOPMENT SOCIETY, Sri Vasavi Heights, 70-13-1708, 2nd Ln, beside Guntur, I.P.D Colony, Area, Sangadigunta, Guntur, Andhra Pradesh 522003, India',
  phone: '+91 95020 46096',
  landline: '0863 2947780',
  email: 'pcdsguntur19@gmail.com',
  website: 'www.prajwalacommunitydevelopmentsociety.org',
  social: {
    facebook: 'Prajwala Community Development Society 2019',
    facebookUrl: 'https://www.facebook.com/search/top?q=Prajwala%20Community%20Development%20Society%202019',
    youtube: '@PCDSSOCIALSERVICES-GUNTUR',
    youtubeUrl: 'https://www.youtube.com/@PCDSSOCIALSERVICES-GUNTUR',
    instagram: '@pcds_socialservices',
    instagramUrl: 'https://www.instagram.com/pcds_socialservices/',
  },
  socialLinks: [
    {
      id: 'social-fb',
      platform: 'Facebook',
      label: 'Prajwala Community Development Society 2019',
      url: 'https://www.facebook.com/search/top?q=Prajwala%20Community%20Development%20Society%202019',
    },
    {
      id: 'social-yt',
      platform: 'YouTube',
      label: '@PCDSSOCIALSERVICES-GUNTUR',
      url: 'https://www.youtube.com/@PCDSSOCIALSERVICES-GUNTUR',
    },
    {
      id: 'social-ig',
      platform: 'Instagram',
      label: '@pcds_socialservices',
      url: 'https://www.instagram.com/pcds_socialservices/',
    },
  ] as Array<{ id: string; platform: string; label: string; url: string }>,
  bank: {
    accountName: 'PRAJWALA COMMUNITY DEVELOPMENT SOCIETY',
    bankName: 'ANDHRA PRADESH GRAMEENA BANK (Chaitanya Godavari Grameena Bank)',
    accountNo: '770610100043136',
    ifsc: 'UBIN0CG7706',
    branch: 'Lanchester Road',
    upiId: '7706047528@myapgb',
  },
};

export const FOUNDER_INFO: FounderInfo = {
  name: 'Perumalla Gowri Sireesha',
  qualification: 'B.Com., LL.B.',
  designation: 'Founder & President',
  image: '/images/real/founder/gowri-sireesha.jpg',
  quote: 'Service to humanity is not charity; it is our responsibility.',
  message: [
    'It is with immense joy and gratitude that I welcome you to Prajwala Community Development Society. Our journey began with a simple belief â€” that every human being deserves to live with dignity, care, and hope.',
    'Over the years, we have grown into a family of dedicated volunteers, supporters, and changemakers committed to uplifting the vulnerable, protecting the neglected, and creating sustainable development across Guntur and beyond.',
    'Whether providing safe shelter and loving care to abandoned senior citizens, organizing free medical and hair donation camps, championing legal literacy and child protection, or empowering women and youth with practical skills â€” every initiative is driven by heartfelt dedication.',
    'Together, let us build a society where compassion leads, justice prevails, and no one is left behind.',
  ],
  achievements: [
    { label: 'Senior Citizens Supported', value: '46+' },
    { label: 'Free Meals During COVID-19', value: '12,574' },
    { label: 'Saplings Planted', value: '6,515+' },
    { label: 'Students Reached', value: '3,000+' },
  ],
};

export const ABOUT_TEXT = {
  intro:
    'Prajwala Community Development Society is a non-profit organization committed to improving the quality of life of underprivileged communities. The Society works towards sustainable social development through initiatives in Old-age Home, education, Healthcare- Cancer Patients, womenâ€™s empowerment, child welfare, environmental protection, skill development, and livelihood promotion.',
  missionParagraph:
    'By collaborating with communities, government agencies, and other stakeholders, the organization strives to create equal opportunities, promote social justice, and empower individuals to lead dignified and self-reliant lives.',
};

export const VISION_MISSION_VALUES = {
  vision:
    'To build a society where every individual lives with dignity, care, hope, and equal opportunity, ensuring inclusive development, social justice, and sustainable well-being for all.',
  mission:
    "To empower communities through compassion-driven social services, sustainable development, and human-centered care by promoting education, healthcare, women's empowerment, child welfare, senior citizen support, legal aid, environmental protection, and livelihood opportunities for underprivileged and marginalized communities.",
  coreValues: [
    { name: 'Compassion', description: 'Serving every individual with empathy, warmth, and human dignity.' },
    { name: 'Integrity', description: 'Upholding honesty, ethics, and sincerity in every community initiative.' },
    { name: 'Equality', description: 'Promoting fair and equal opportunities regardless of age, gender, ability, or background.' },
    { name: 'Transparency', description: 'Maintaining clear, open governance and responsible stewardship of resources.' },
    { name: 'Accountability', description: 'Taking full responsibility for measurable impact and community trust.' },
    { name: 'Inclusiveness', description: 'Ensuring vulnerable and marginalized groups are never left behind.' },
  ],
};

export const OBJECTIVES = [
  { id: 1, title: 'Promoting education', description: 'Supporting learning, educational awareness, and student development across underserved communities.', icon: 'GraduationCap' },
  { id: 2, title: 'Providing health services', description: 'Organizing free medical camps, health awareness, blood donation, and preventive healthcare services.', icon: 'HeartPulse' },
  { id: 3, title: "Women's empowerment", description: 'Advancing leadership, skill training, self-defence, and economic independence for women and girls.', icon: 'Users' },
  { id: 4, title: 'Welfare of the elderly', description: 'Operating our Old Age Home with safe shelter, nutritious food, medical care, and emotional support.', icon: 'Home' },
  { id: 5, title: 'Child welfare', description: 'Protecting child rights, education, nutrition, and safety through 112/1098 & POCSO awareness.', icon: 'Baby' },
  { id: 6, title: 'Free legal services', description: 'Conducting legal literacy camps, rights counselling, and facilitating free legal assistance.', icon: 'Scale' },
  { id: 7, title: 'Environmental protection', description: 'Driving tree plantation, park cleaning, and sustainable environmental practices in Guntur.', icon: 'Trees' },
  { id: 8, title: 'Livelihood development', description: 'Providing vocational training, tailoring programs, and income-generation support.', icon: 'Briefcase' },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    slug: 'hair-donation',
    title: 'Hair Donation Campaigns for Cancer Patients',
    shortTitle: 'Hair Donation',
    category: 'Healthcare & Cancer Support',
    summary:
      'Encouraging voluntary hair donations to help prepare wigs for cancer patients, restoring dignity, confidence, and hope during treatment.',
    fullDescription: [
      'Prajwala Community Development Society (PCDS) organizes dedicated Hair Donation Campaigns to support cancer patients undergoing chemotherapy and treatment.',
      'Successfully organized 3 Hair Donation Camps, where 17 voluntary hair donors contributed their hair to support the preparation of wigs for cancer patients, restoring hope and confidence.',
    ],
    image: '/assets/pcds-gallery/Voluntary_Hair_Donation_Camp_Enhanced.jpg',
    galleryImages: [
      '/assets/pcds-gallery/Voluntary_Hair_Donation_Camp_Enhanced.jpg',
      '/assets/pcds-gallery/Hair_Donation_Camp_Enhanced.png',
      '/assets/pcds-gallery/Six-Smiles-One-Hair-Donation-Mission.png',
      '/assets/pcds-gallery/Hair-Donation-Journey_-Before-During-After.png',
      '/assets/pcds-gallery/Way2News-Hair-Donation-Journey.png',
    ],
    highlights: [
      'Voluntary hair donation drives with youth and women',
      'Supporting wig preparation for cancer patients',
      'Restoring dignity, confidence, and emotional hope',
    ],
    metrics: [
      { label: 'Hair Donation Camps Conducted', value: '3' },
      { label: 'Voluntary Hair Donors', value: '17' },
    ],
  },
  {
    slug: 'old-age-home',
    title: 'Senior Citizen Care & Old Age Home Services',
    shortTitle: 'Old Age Home',
    category: 'Senior Citizen Welfare',
    summary:
      'PCDS is currently operating an Old Age Home that provides safe shelter, nutritious food, clothing, healthcare support, emotional care, and a dignified living environment for 25 senior citizens.',
    fullDescription: [
      'PCDS is currently operating an Old Age Home that provides safe shelter, nutritious food, clothing, healthcare support, emotional care, and a dignified living environment for 25 senior citizens. The organization is committed to ensuring that every resident receives compassionate care, respect, and a sense of belonging.',
      'Since its establishment, the Old Age Home has provided shelter, food, clothing, healthcare, and emotional support to 46 senior citizens. Currently, 25 senior citizens are residing in the Home, receiving continuous care and support.',
    ],
    image: '/assets/pcds-gallery/PCDS_Old_Age_Home_Meal_Care_Enhanced.jpg',
    galleryImages: [
      '/assets/pcds-gallery/PCDS_Old_Age_Home_Meal_Care_Enhanced.jpg',
      '/assets/pcds-gallery/Senior_Citizen_Daily_Care_Enhanced.jpg',
      '/assets/pcds-gallery/Joined_in_Old_Age_Homes_Enhanced.jpg',
      '/assets/pcds-gallery/Community-Elder-Care-in-Bengaluru.png',
    ],
    highlights: [
      'Safe and dignified residential shelter in Sangadi Gunta Area, Guntur',
      'Daily nutritious meals, clothing, and regular health check-ups',
      'Emotional care, companionship, and community belonging',
    ],
    metrics: [
      { label: 'Senior Citizens Supported (Since Inception)', value: '46+' },
      { label: 'Currently Residing in Old Age Home', value: '25' },
    ],
  },
  {
    slug: 'disability-support',
    title: 'Support for Persons with Disabilities',
    shortTitle: 'Disability Support',
    category: 'Inclusion & Accessibility',
    summary:
      'Promoting inclusion, equal opportunities, assistive support, awareness, and access to welfare services for persons with disabilities.',
    fullDescription: [
      'PCDS works actively to promote inclusion, equal opportunities, assistive support, awareness, and access to welfare schemes for persons with disabilities.',
      'Through our PCDS Old Age & Persons with Disabilities Home and community outreach, we strive to ensure dignified living, social acceptance, and practical support.',
    ],
    image: '/assets/pcds-gallery/Hospital-Corridor-Care-Team-and-Patient.png',
    galleryImages: [
      '/assets/pcds-gallery/Hospital-Corridor-Care-Team-and-Patient.png',
      '/assets/pcds-real/old-age-home-checkup.png',
    ],
    highlights: [
      'Inclusive support and community awareness',
      'Access to welfare schemes and assistive care',
      'Dignified living and equal opportunity advocacy',
    ],
  },
  {
    slug: 'women-empowerment',
    title: 'Women Empowerment & Gender Equality',
    shortTitle: 'Women Empowerment',
    category: 'Women & Leadership',
    summary:
      "Organizing skill development programs, awareness campaigns, leadership training, health education, and initiatives that promote women's rights and economic independence.",
    fullDescription: [
      "PCDS organizes skill development programs, awareness campaigns, leadership training, health education, and initiatives that promote women's rights and economic independence.",
      'Our women empowerment programmes equip women across urban and rural Guntur with confidence, legal awareness, health knowledge, and livelihood skills.',
    ],
    image: '/assets/pcds-gallery/Women_Empowerment_Rights_Literacy_Enhanced.jpg',
    galleryImages: [
      '/assets/pcds-gallery/Women_Empowerment_Rights_Literacy_Enhanced.jpg',
      '/assets/pcds-gallery/Womens_Day_Celebrations_Enhanced.jpg',
      '/assets/pcds-gallery/Telugu-Newspaper-Sewing-Machine-Distribution.png',
    ],
    highlights: [
      'Skill development & vocational workshops',
      'Leadership training & gender equality awareness',
      'Health education & economic independence initiatives',
    ],
  },
  {
    slug: 'child-welfare',
    title: 'Child Welfare & Education Support',
    shortTitle: 'Child Welfare',
    category: 'Children & Education',
    summary:
      "Supporting children's education, health, nutrition, protection, and overall development through community-based initiatives.",
    fullDescription: [
      "PCDS is dedicated to supporting children's education, health, nutrition, protection, and overall development through community-based initiatives.",
      'Through our Child Protection & Legal Awareness campaigns, PCDS has created awareness among over 3,000 students on Emergency Response Support System (112), Childline (1098), the POCSO Act, child rights, child safety, and other child protection laws through awareness programs conducted in educational institutions and communities.',
    ],
    image: '/assets/pcds-gallery/District-Awareness-Campaign-Classroom-Collage.png',
    galleryImages: [
      '/assets/pcds-gallery/District-Awareness-Campaign-Classroom-Collage.png',
      '/assets/pcds-gallery/Youth_Day_Enhanced.png',
    ],
    highlights: [
      'Awareness on Emergency Response Support System (112) & Childline (1098)',
      'POCSO Act, child rights, and child safety education',
      'Support for educational institutions, orphanages, and communities',
    ],
    metrics: [{ label: 'Students Reached Through Awareness Programmes', value: '3,000+' }],
  },
  {
    slug: 'legal-aid',
    title: 'Legal Awareness & Free Legal Aid',
    shortTitle: 'Legal Aid',
    category: 'Justice & Rights',
    summary:
      'Conducting legal literacy programs, rights awareness campaigns, counselling, and facilitating access to free legal assistance for disadvantaged communities.',
    fullDescription: [
      'Founded by a Legal Professional (Advocate), PCDS conducts legal literacy programs, rights awareness campaigns, counselling, and facilitates access to free legal assistance for disadvantaged communities.',
      'Special focus is placed on empowering victims of domestic violence, abuse, or social injustice, as well as educating citizens on constitutional rights and child protection laws.',
    ],
    image: '/assets/pcds-real/community-document-presentation.png',
    galleryImages: [
      '/assets/pcds-real/community-document-presentation.png',
      '/assets/pcds-real/rural-community-meeting.png',
    ],
    highlights: [
      'Legal literacy & constitutional rights campaigns',
      'Counselling for victims of domestic violence and social injustice',
      'Facilitating free legal assistance for marginalized families',
    ],
  },
  {
    slug: 'healthcare',
    title: 'Healthcare & Community Welfare',
    shortTitle: 'Medical Camps',
    category: 'Public Health',
    summary:
      'Organizing health awareness programs, medical camps, blood donation drives, hygiene campaigns, and preventive healthcare initiatives.',
    fullDescription: [
      'PCDS has conducted 5 Free Medical Camps, providing health check-ups, medical consultations, basic treatment, and health awareness services to underprivileged communities.',
      'In addition, PCDS has organized 7 Blood Donation Camps in partnership with the Indian Red Cross Society and local medical volunteers to support emergency blood needs in Guntur.',
    ],
    image: '/assets/pcds-gallery/Medical_Camp_Enhanced.jpg',
    galleryImages: [
      '/assets/pcds-gallery/Medical_Camp_Enhanced.jpg',
      '/assets/pcds-gallery/Medical_Camp_1_Enhanced.jpg',
      '/assets/pcds-gallery/Sakshi_Eye_Camp_Enhanced.png',
      '/assets/pcds-gallery/Paper_Cutting_Eye_Camp_Enhanced.png',
      '/assets/pcds-gallery/Voluntary_Blood_Donation_Drive_Enhanced.jpg',
      '/assets/pcds-gallery/Indian-Red-Cross-Blood-Donation-Camp.png',
    ],
    highlights: [
      'Free health check-ups, consultations, and basic treatment',
      'Voluntary Blood Donation Camps with Indian Red Cross Society',
      'Preventive healthcare & hygiene awareness campaigns',
    ],
    metrics: [
      { label: 'Free Medical Camps', value: '5' },
      { label: 'Blood Donation Camps', value: '7' },
    ],
  },
  {
    slug: 'environment',
    title: 'Environmental Protection & Sustainable Development',
    shortTitle: 'Environment Care',
    category: 'Green & Sustainability',
    summary:
      'Conducting tree plantation drives, cleanliness campaigns, environmental awareness programs, and promoting sustainable community practices.',
    fullDescription: [
      'PCDS conducts tree plantation drives, park cleaning & gardening drives, Swachh Bharat cleanliness campaigns, and environmental awareness programs across Guntur.',
      'Planted more than 6,515 saplings since 2018 across rural and urban areas of Guntur with the support of Government officials, contributing to environmental sustainability and community participation.',
    ],
    image: '/assets/pcds-gallery/Public_Park_Cleanliness_Gardening_Enhanced.png',
    galleryImages: [
      '/assets/pcds-gallery/Public_Park_Cleanliness_Gardening_Enhanced.png',
      '/assets/pcds-gallery/Green-School-Environmental-Awareness-Drive.png',
      '/assets/pcds-real/tree-planting-ceremony.png',
    ],
    highlights: [
      '6,515+ saplings planted since 2018 across rural & urban Guntur',
      'Park cleaning, gardening & Swachh Bharat drives (3x Swachh Bharat Award winner)',
      'Eco-friendly Ganesh idol distribution & climate awareness',
    ],
    metrics: [{ label: 'Saplings Planted Since 2018', value: '6,515+' }],
  },
  {
    slug: 'livelihood',
    title: 'Livelihood Development & Skill Enhancement',
    shortTitle: 'Skill Development',
    category: 'Skills & Livelihood',
    summary:
      'Supporting vocational training, entrepreneurship, and income-generation opportunities to improve self-reliance among economically weaker sections.',
    fullDescription: [
      'PCDS supports vocational training, entrepreneurship, and income-generation opportunities to improve self-reliance among economically weaker sections.',
      'Key programmes include Tailoring Training for Homemakers (2017â€“2020) and Block-Level Youth & Sports Development initiatives to build practical skills, confidence, and economic independence.',
    ],
    image: '/assets/pcds-gallery/Youth_Sports_Athletic_Meets_Enhanced.jpg',
    galleryImages: [
      '/assets/pcds-gallery/Youth_Sports_Athletic_Meets_Enhanced.jpg',
      '/assets/pcds-gallery/Certificate-Handover-at-Nehru-Yuva-Kendra.png',
      '/assets/pcds-gallery/Mana_Herolu_Enhanced.jpg',
      '/assets/pcds-real/tailoring-group.png',
    ],
    highlights: [
      'Tailoring Training for Homemakers (2017â€“2020)',
      'Vocational training & entrepreneurship support',
      'Block-Level Sports Meets & youth engagement',
    ],
  },
  {
    slug: 'disaster-relief',
    title: 'Disaster Relief & Humanitarian Assistance',
    shortTitle: 'Disaster Relief',
    category: 'Emergency Response',
    summary:
      'Extending emergency relief, essential supplies, and rehabilitation support to communities affected by natural or other disasters.',
    fullDescription: [
      'PCDS extends emergency relief, essential supplies, and rehabilitation support to communities affected by natural disasters and public health emergencies.',
      'During the COVID-19 pandemic (2020â€“2021), PCDS served 12,574 free meals to highway travellers and migrant workers for 43 days, supported 4,708+ dry ration beneficiaries (3,458 in 2020 + 1,250 in 2021), distributed 45,000 face masks and 279 litres of sanitizers, provided oxygen concentrators on free loan, and distributed medicine & discharge kits at GGH.',
    ],
    image: '/assets/pcds-gallery/Dry_Ration_Kit_Distribution_Enhanced_HD.jpg',
    galleryImages: [
      '/assets/pcds-gallery/Dry_Ration_Kit_Distribution_Enhanced_HD.jpg',
      '/assets/pcds-gallery/Community-Food-Distribution-Courtyard.png',
      '/assets/pcds-gallery/Masked-Community-Aid-Distribution-Lane.png',
      '/assets/pcds-gallery/Nighttime-Relief-Distribution-in-India.png',
    ],
    highlights: [
      '4,708+ Dry Ration Beneficiaries & 12,574 Free Meals during COVID-19',
      '45,000 face masks & 279 litres of sanitizer distributed',
      'Oxygen concentrators on free loan, Red Zone vegetable & medicine supply',
    ],
    metrics: [
      { label: 'Free Meals Served (COVID-19)', value: '12,574' },
      { label: 'Dry Ration Beneficiaries', value: '4,708+' },
      { label: 'Face Masks Distributed', value: '45,000' },
      { label: 'Sanitizer Distributed', value: '279 Litres' },
    ],
  },
  {
    slug: 'self-defence',
    title: 'Self-Defence Training Programs',
    shortTitle: 'Self-Defence Training',
    category: 'Women Safety & Empowerment',
    summary:
      'Organizing self-defence training workshops to equip girls and women with practical self-protection skills, physical confidence, and personal safety awareness.',
    fullDescription: [
      'PCDS organizes professional self-defence training workshops to equip girls and women with practical self-protection skills, physical confidence, promote personal safety, and empower them to respond effectively in challenging situations.',
      "Trained 320 girls and women in self-defence and personal safety. The training programs were conducted at B.H.H. Women's Degree College, Guntur, Government Women's Degree College, Guntur, and in rural communities of Pattipadu Mandal.",
    ],
    image: '/assets/pcds-gallery/Self_Defence_Workshop_Enhanced.jpg',
    galleryImages: [
      '/assets/pcds-gallery/Self_Defence_Workshop_Enhanced.jpg',
      '/assets/pcds-gallery/Martial_Arts_Personal_Safety_Training_Enhanced.png',
      '/assets/pcds-gallery/Newspaper_Self_Defence_Enhanced.png',
    ],
    highlights: [
      'Practical martial arts and personal safety techniques',
      "Conducted at B.H.H. Women's Degree College & Govt. Women's Degree College, Guntur",
      'Rural outreach in Pattipadu Mandal & selected government/orphanage schools',
      'Led by Silambam Association Guntur martial arts instructors',
    ],
    metrics: [{ label: 'Girls & Women Trained in Self-Defence', value: '320' }],
  },
  {
    slug: 'sparsha-counselling',
    title: 'Sparsha Counselling Centre (Women & Girls Mental Health Support)',
    shortTitle: 'Sparsha Counselling Centre',
    category: 'Mental Health & Counselling',
    summary:
      'A dedicated non-clinical mental health support and guidance centre for women and adolescent girls â€” Listen â€¢ Support â€¢ Empower (à°®à°¹à°¿à°³à°²à± & à°¬à°¾à°²à°¿à°•à°² à°®à°¾à°¨à°¸à°¿à°• à°¸à°¹à°¾à°¯ à°®à°°à°¿à°¯à± à°®à°¾à°°à±à°—à°¦à°°à±à°¶à°• à°•à±‡à°‚à°¦à±à°°à°‚).',
    fullDescription: [
      'Sparsha Counselling Centre is a dedicated mental health support and guidance initiative by Prajwala Community Development Society (PCDS) helping women and girls stay mentally strong, face life positively, and find the right path forward. You Are Not Alone â€” à°®à°¾à°Ÿà±à°²à°¾à°¡à°‚à°¡à°¿ â€¢ à°®à°¨à°¸à± à°¤à±‡à°²à°¿à°• à°šà±‡à°¸à±à°•à±‹à°‚à°¡à°¿ â€¢ à°§à±ˆà°°à±à°¯à°‚à°—à°¾ à°®à±à°‚à°¦à±à°•à± à°¸à°¾à°—à°‚à°¡à°¿.',
      'How We Help (à°®à±‡à°®à± à°Žà°²à°¾ à°¸à°¹à°¾à°¯à°®à± à°šà±‡à°¸à±à°¤à°¾à°®à±): Welcome, non-judgmental listening (à°µà°¿à°¨à°¡à°‚ â€” à°†à°¹à±à°µà°¾à°¨à°ªà±‚à°°à±à°µà°•à°‚à°—à°¾, à°¤à±€à°°à±à°ªà± à°²à±‡à°•à±à°‚à°¡à°¾), mental and emotional support, family and relationship guidance, support for financial stress/debt/investment anxiety, academic and exam stress counselling, and support for depression and emotional distress.',
      'Trained counsellors with a Psychology degree provide compassionate non-clinical support, with referral to a Clinical Psychologist when needed for severe mental health issues. Every conversation is kept 100% confidential (à°—à±‹à°ªà±à°¯à°¤à°¾ à°¹à°¾à°®à±€) and never shared without consent. Women and girls aged 18+ can visit independently, or below 18 with parent/guardian consent.',
    ],
    image: '/assets/pcds-real/sparsha-banner.png',
    galleryImages: [
      '/assets/pcds-real/sparsha-banner.png',
      '/assets/pcds-real/sparsha-telugu-poster.png',
      '/assets/activities/sparsha-telugu-poster.png',
    ],
    highlights: [
      'Non-judgmental listening, emotional support & family/relationship guidance',
      'Counselling for academic/exam stress, financial anxiety & depression',
      'Counsellors with Psychology degree + referral to Clinical Psychologist when needed',
      '100% Confidentiality Guarantee â€” friendly, supportive & caring atmosphere',
      'For women & girls aged 18+ independently, or below 18 with parent/guardian consent',
      'Contact Sparsha Centre: +91 95020 46096 â€¢ Door No. 70-13-1708, IPD Colony 2nd Lane, Sangadigunta, Guntur-522003',
    ],
    metrics: [
      { label: 'Confidential Support', value: '100%' },
      { label: 'Dedicated Centre', value: 'Women & Girls' },
    ],
  },
  {
    slug: 'blood-donation',
    title: 'Voluntary Blood Donation Drives & Emergency Health Support',
    shortTitle: 'Blood Donation',
    category: 'Emergency Healthcare & Red Cross',
    summary:
      'Organizing voluntary blood donation camps in partnership with the Indian Red Cross Society to ensure life-saving blood supplies for critical hospital patients and emergency cases.',
    fullDescription: [
      'Prajwala Community Development Society (PCDS) regularly organizes Voluntary Blood Donation Camps in active collaboration with the Indian Red Cross Society and local health institutions.',
      'Successfully conducted 7 Blood Donation Camps across Guntur District, motivating youth, volunteers, and community members to donate blood voluntarily and save precious lives during medical emergencies, surgeries, and critical patient care.',
    ],
    image: '/images/real/services/blood-donation-1.jpg',
    galleryImages: [
      '/images/real/services/blood-donation-1.jpg',
    ],
    highlights: [
      'Organized in active partnership with Indian Red Cross Society, Guntur',
      'Life-saving support for emergency patients, surgeries, and thalassemia cases',
      'Community awareness on voluntary donation, health benefits, and safety',
    ],
    metrics: [{ label: 'Blood Donation Camps Conducted', value: '7' }],
  },
];

export const TARGET_BENEFICIARIES = [
  { id: '01', label: 'Underprivileged and economically weaker families', icon: 'Users' },
  { id: '02', label: 'Women and Girls', icon: 'HeartHandshake' },
  { id: '03', label: 'Children and Adolescents', icon: 'Smile' },
  { id: '04', label: 'Legal Aid', icon: 'Scale' },
  { id: '05', label: 'Senior Citizens', icon: 'Home' },
  { id: '06', label: 'Persons with Disabilities', icon: 'Accessibility' },
  { id: '07', label: 'Cancer patients and individuals requiring emotional and social support', icon: 'Ribbon' },
  { id: '08', label: 'Orphans and vulnerable children', icon: 'ShieldCheck' },
  { id: '09', label: 'Environment', icon: 'Globe' },
  { id: '10', label: 'Youth seeking education, skill development, and employment opportunities', icon: 'GraduationCap' },
  { id: '11', label: 'Rural and underserved communities', icon: 'MapPin' },
  { id: '12', label: 'Victims of domestic violence, abuse, or social injustice', icon: 'ShieldAlert' },
  { id: '13', label: 'People requiring free legal aid and legal awareness', icon: 'Gavel' },
  { id: '14', label: 'Communities affected by natural disasters and emergencies', icon: 'LifeBuoy' },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  { id: '01', number: 46, suffix: '+', label: 'Senior Citizens Supported', detail: 'Since Inception', iconName: 'Users' },
  { id: '02', number: 25, suffix: '', label: 'Senior Citizens Currently Residing', detail: 'In the Old Age Home', iconName: 'Home' },
  { id: '03', number: 12574, suffix: '', label: 'Free Meals Served During COVID-19', detail: 'For 43 days to travellers & migrant workers', iconName: 'Utensils' },
  { id: '04', number: 4708, suffix: '+', label: 'Dry Ration Beneficiaries', detail: '3,458 in 2020 + 1,250 in 2021', iconName: 'PackageCheck' },
  { id: '05', number: 45000, suffix: '', label: 'Face Masks Distributed', detail: 'COVID-19 Preventive Drive', iconName: 'Shield' },
  { id: '06', number: 279, suffix: ' Litres', label: 'Sanitizer Distributed', detail: 'Across communities & institutions', iconName: 'Droplets' },
  { id: '07', number: 3, suffix: '', label: 'Hair Donation Camps', detail: 'Conducted for cancer patients', iconName: 'Sparkles' },
  { id: '08', number: 17, suffix: '', label: 'Voluntary Hair Donors', detail: 'Supporting wig preparation', iconName: 'Heart' },
  { id: '09', number: 7, suffix: '', label: 'Blood Donation Camps', detail: 'With Indian Red Cross Society', iconName: 'Droplet' },
  { id: '10', number: 5, suffix: '', label: 'Free Medical Camps', detail: 'Health check-ups & consultations', iconName: 'Stethoscope' },
  { id: '11', number: 320, suffix: '', label: 'Girls & Women Trained', detail: 'In Sparsha Counselling, Self-Defence & personal safety', iconName: 'Award' },
  { id: '12', number: 6515, suffix: '+', label: 'Saplings Planted', detail: 'Since 2018 across Guntur', iconName: 'Trees' },
  { id: '13', number: 3000, suffix: '+', label: 'Students Reached', detail: 'Through Awareness Programmes', iconName: 'GraduationCap' },
];

export const COVID_RESPONSE_BULLETS = [
  'Dry Ration Distribution â€“ 4,708+ beneficiaries (3,458 in 2020 + 1,250 in 2021)',
  'Free Meals for 12,574 highway travellers and migrant workers for 43 days',
  'Distribution of 45,000 face masks and 279 litres of sanitizers',
  'Door-to-door COVID-19 awareness campaigns',
  'Awareness programmes for Grama Sachivalayam and community volunteers',
  'Medicine distribution in Red Zone areas',
  'Transportation support for pregnant women during lockdown',
  'Support to orphanages and old age homes',
  'Distribution of sanitary napkins to migrant women and orphanages',
  'Supply of vegetables to Red Zone families',
  'Assistance to migrant workers through registration, temporary shelter, and travel support',
  'Distribution of health drinks and packed food to migrant workers travelling by bicycles',
  'Transportation of COVID-19 victims with the support of local authorities',
  'Distribution of eco-friendly Ganesh idols during Ganesh Chaturthi',
  'Oxygen concentrators provided on a free loan basis',
  'COVID discharge kits (masks & dry fruits) distributed to patients discharged from GGH',
  'Vaccination support for inmates of orphanages and old age homes',
  'Volunteer support to the Indian Red Cross Society',
];

export const AWARDS: AwardItem[] = [
  {
    id: 'award-1',
    title: 'Appreciation Award (2025)',
    year: '2025',
    presenter: 'Nara Lokesh & Guntur District Collector (MY Bharat)',
    description:
      'Honoured on the occasion of the 79th Independence Day (2025) for outstanding services under Mera Yuva Bharat (MY Bharat). The appreciation award was presented by Nara Lokesh and received through the Guntur District Collector.',
  },
  {
    id: 'award-2',
    title: 'Appreciation Award for COVID-19 Services (2021)',
    year: '15 August 2021',
    presenter: 'Shri A. S. Dinesh Kumar, IAS, District Collector, Guntur',
    description:
      'In recognition of outstanding services rendered during the COVID-19 pandemic, an Appreciation Certificate was received from Shri A. S. Dinesh Kumar, IAS, District Collector, Guntur on the occasion of the 75th Independence Day (15 August 2021).',
  },
  {
    id: 'award-3',
    title: 'Best Youth Club Award',
    year: '2020â€“2021',
    presenter: 'Nehru Yuva Kendra Sangathan (District Level)',
    description:
      'Awarded by the Nehru Yuva Kendra Sangathan at the District Level for outstanding youth development and community service initiatives in 2020â€“2021.',
  },
  {
    id: 'award-4',
    title: 'Swachh Bharat Awards',
    year: 'Since 2018 (3 Consecutive Years)',
    presenter: 'Swachh Bharat Mission',
    description:
      'Recipient of the Swachh Bharat Award for three consecutive years (since 2018) in recognition of contributions to cleanliness, sanitation, and community awareness.',
  },
  {
    id: 'award-5',
    title: 'Best Volunteer Award',
    year: 'Honoured Twice',
    presenter: 'Indian Red Cross Society',
    description:
      'Honoured twice by the Indian Red Cross Society for exemplary voluntary service and humanitarian activities.',
  },
  {
    id: 'award-6',
    title: 'Mahila Meekosam Recognition Award',
    year: 'District Recognition',
    presenter: 'Superintendent of Police, Guntur District',
    description:
      "Presented by the Superintendent of Police, Guntur District in recognition of outstanding contributions towards women's welfare, empowerment, and public awareness.",
  },
  {
    id: 'award-7',
    title: 'Government & NGO Recognition',
    year: 'Ongoing',
    presenter: 'Government Departments, NGOs & Educational Institutions',
    description:
      'Received several certificates of appreciation and recognition from various Government Departments, Non-Government Organizations (NGOs), educational institutions, and community organizations for dedicated social service and community development initiatives.',
  },
];

export const FUTURE_PLANS: FuturePlanItem[] = [
  {
    number: '01',
    title: 'Expansion of Senior Citizen Care Services',
    description:
      'By strengthening and upgrading the existing Old Age Home with improved healthcare, rehabilitation, and recreational facilities.',
  },
  {
    number: '02',
    title: 'Establishment of a Free Legal Aid & Counselling Centre',
    description: 'To provide legal assistance, awareness, and support to vulnerable and marginalized communities.',
  },
  {
    number: '03',
    title: 'Development of Skill Training & Livelihood Centres',
    description: 'To enhance employability and promote sustainable income opportunities for youth and women.',
  },
  {
    number: '04',
    title: "Expansion of Women's Empowerment Programmes",
    description: 'Including entrepreneurship development, digital literacy, leadership, and financial literacy training.',
  },
  {
    number: '05',
    title: 'Expansion of Free Medical Camps and Preventive Healthcare Services',
    description: 'In rural and underserved communities.',
  },
  {
    number: '06',
    title: 'Establish a Shelter and Support Centre for Persons with Disabilities',
    description:
      'To provide safe accommodation, healthcare, rehabilitation, skill development, and livelihood opportunities for a dignified and independent life.',
  },
  {
    number: '07',
    title: 'Strengthening Child Welfare and Educational Support Programmes',
    description: 'Through scholarships, mentoring, and life-skills education.',
  },
  {
    number: '08',
    title: 'Environmental Sustainability Initiatives',
    description: 'Including large-scale tree plantation drives, waste management awareness, and climate action programmes.',
  },
  {
    number: '09',
    title: 'Youth Leadership and Employment Initiatives',
    description: 'Through career guidance, vocational training, and community volunteering programmes.',
  },
  {
    number: '10',
    title: 'Partnerships with Government, CSR, and Development Organizations',
    description: 'To expand the reach and sustainability of community development initiatives.',
  },
];

export const LEGAL_DETAILS = [
  { particular: 'Organization Name', detail: 'Prajwala Community Development Society' },
  { particular: 'Registration Number', detail: '240/2019' },
  { particular: 'Registration Date', detail: '03 Aug 2019' },
  { particular: 'Unique ID for NGO', detail: 'AP/2021/0280454' },
  { particular: 'PAN', detail: 'AAJAP2309P' },
  { particular: '12A', detail: 'AAJAP2309P25HY01' },
  { particular: '80G', detail: 'AAJAP2309P25HY02' },
  { particular: 'CSR-1 (CSER-1)', detail: 'CSR00108210' },
  { particular: 'FCRA', detail: 'Not Applicable' },
];

export const GOVERNING_BODY = [
  { position: 'President', responsibility: 'Overall Leadership (Founder & Legal Professional â€“ Advocate)' },
  { position: 'Vice President', responsibility: 'Supports President' },
  { position: 'Secretary', responsibility: 'Administration' },
  { position: 'Joint Secretary', responsibility: 'Programme Coordination' },
  { position: 'Treasurer', responsibility: 'Finance & Accounts' },
  { position: 'Executive Committee Members (2)', responsibility: 'Governance & Monitoring' },
];

export const IMPLEMENTATION_TEAM = [
  { position: 'Programme Coordinator', responsibility: 'Programme Management' },
  { position: 'Old Age Home Coordinator', responsibility: 'Elder Care Services' },
  { position: 'Social Workers', responsibility: 'Community Outreach' },
  { position: 'Legal Advisor', responsibility: 'Legal Aid' },
  { position: 'Medical Volunteers', responsibility: 'Health Services' },
  { position: 'Counsellors / Psychology Counsellor', responsibility: 'Counselling / Psychology Counselling' },
  { position: 'Self-Defence Trainers', responsibility: 'Women Safety Training' },
  { position: 'Volunteer Team', responsibility: 'Field Support' },
];

export const ADVISORY_TEAM: AdvisoryMember[] = [
  {
    name: 'Dr. SAHAN KUMAR Garu',
    designation: 'REAKHA CLINIC, Inner Ring Road, Guntur',
    role: 'General Physician',
    responsibilities:
      'Provides medical consultations, regular health check-ups, treatment guidance, and preventive healthcare services for beneficiaries.',
    image: '/images/real/advisory/dr-sahan-kumar.jpg',
    clinic: 'REAKHA CLINIC, Inner Ring Road, Guntur',
  },
  {
    name: 'Dr. Ch. SOWMYA, B.D.S.; F.A.G.E.',
    designation:
      'Cosmetic Dental Surgeon â€” SOWMYA MULTI SPECIALITY DENTAL CLINIC, (Kothapet, Guntur)',
    role: 'Dental Surgeon',
    responsibilities:
      'Supports oral health awareness, dental screening, and preventive dental care programmes.',
    image: '/images/real/advisory/dr-sowmya.jpg',
    clinic: 'SOWMYA MULTI SPECIALITY DENTAL CLINIC, (Kothapet, Guntur)',
  },
  {
    name: '2. Dr. Ch. Naveen, M.D.S.',
    designation:
      'Prosthodontics & Implantologist â€” SOWMYA MULTI SPECIALITY DENTAL CLINIC, (Kothapet, Guntur)',
    role: 'Dental Surgeon',
    responsibilities:
      'Supports dental consultations, oral healthcare awareness, restorative treatments, and preventive dental care.',
    image: '/images/real/advisory/dr-naveen.jpg',
    clinic: 'SOWMYA MULTI SPECIALITY DENTAL CLINIC, (Kothapet, Guntur)',
  },
  {
    name: 'RAFA LABS, R.Agraharam',
    designation: 'Dr. SAHAN KUMAR Garu',
    role: 'Medical Laboratory Professionals',
    responsibilities:
      'Assist in diagnostic services, health screening camps, laboratory investigations, and medical reporting.',
    image: '/images/real/advisory/dr-sahan-kumar.jpg',
    clinic: 'RAFA LABS, R.Agraharam, Guntur',
  },
  {
    name: 'B. Sharmila',
    designation: 'Assistant Professor & Psychologist, Guntur',
    role: 'Psychology Professor / Mental Health Expert',
    responsibilities:
      'Provides psychological counselling, emotional well-being support, mental health awareness, and behavioural guidance.',
    image: '/images/real/advisory/b-sharmila.jpg',
    clinic: 'Guntur, Andhra Pradesh',
  },
  {
    name: 'B. Krishnabharath',
    designation:
      'Psychologist Founder President Advanced Psychological services Association (APA India) Hyderabad',
    role: 'Psychology Professor / Mental Health Expert',
    responsibilities:
      'Provides psychological counselling, emotional well-being support, mental health awareness, and behavioural guidance.',
    image: '/images/real/advisory/krishnabharath.jpg',
    clinic: 'APA India, Hyderabad',
  },
  {
    name: 'R.SIVARAMA KRISHNA (VARMA)',
    designation: 'Silambam Association GUNTUR',
    role: 'Self-Defence Trainer / Martial Arts Instructor',
    responsibilities:
      'Provides expert guidance and conducts self-defence training sessions for women, adolescent girls, students, and community groups to promote safety, confidence, and empowerment.',
    image: '/images/real/advisory/dummy-trainer.png',
    clinic: 'Silambam Association GUNTUR',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'The legal awareness camp conducted by PCDS opened our eyes to our rights. We are much more confident now in protecting ourselves and our families.',
    name: 'Sunitha V.',
    role: 'Beneficiary, Women Empowerment & Legal Aid',
  },
  {
    quote:
      'Volunteering at the old age home has been the most fulfilling experience of my life. PCDS is a true family where every senior citizen lives with unconditional dignity and love.',
    name: 'Rahul S.',
    role: 'Dedicated Volunteer',
  },
  {
    quote:
      'The timely medical camp saved my fatherâ€™s life through early diagnosis and free medication. We couldnâ€™t afford private treatment otherwise. Bless this society.',
    name: 'Ramesh K.',
    role: 'Community Member & Healthcare Beneficiary',
  },
  {
    quote:
      'Donating my hair for cancer patients through PCDS gave me immense joy. Their wig preparation and handover process is so transparent, caring, and deeply moving.',
    name: 'Anjali M.',
    role: 'Voluntary Hair Donor',
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: '2014',
    title: 'Inception of Community Service',
    description:
      'Initial grassroots field initiatives, local drives, and social welfare support launched in Guntur by our founder Advocate Perumalla Gowri Sireesha.',
  },
  {
    year: '2017â€“2018',
    title: 'Expansion of Local Programs & Green Drives',
    description:
      'Conducted large-scale tree plantation drives with government officials, free medical camps, and tailoring training for homemakers.',
  },
  {
    year: '2019',
    title: 'Formal Registration of PCDS',
    description:
      'Officially registered under the Andhra Pradesh Societies Registration Act, 2001 (Reg. No. 240/2019) on 03 August 2019.',
  },
  {
    year: '2020â€“2021',
    title: 'COVID-19 Emergency Relief Mission',
    description:
      'Served 12,574 free meals to highway travellers and migrant workers for 43 days, distributed 4,708+ dry ration kits, 45,000 masks, and provided free oxygen concentrators.',
  },
  {
    year: '2022â€“2023',
    title: 'Special Care Initiatives & Hair Donation',
    description:
      'Launched 3 voluntary Hair Donation Camps for cancer wigs, expanded PCDS Old Age Home to 25 residents, and trained 320 girls in self-defence.',
  },
  {
    year: '2024â€“Present',
    title: 'Sustainable Growth & Permanent Care Center',
    description:
      'Over 6,515+ trees planted, 46+ elders supported since inception, 3,000+ students educated on child rights, and advancing towards our permanent Community Care Center.',
  },
];

export const WHY_SUPPORT_US = {
  paragraphs: [
    'Prajwala Community Development Society (PCDS) believes that every individual deserves dignity, care, hope, and equal opportunities, regardless of their age, gender, physical ability, or economic background.',
    'Since its inception, PCDS has been committed to serving society with compassion and integrity. Most of our programmes have been sustained through the personal contributions of our President, Vice President, Executive Committee Members, volunteers, and generous well-wishers. Their dedication has enabled us to continue serving vulnerable communities even with limited resources.',
    'Today, the needs of our communities are growing rapidly. Every day, we meet more senior citizens in need of care, more women seeking safety and empowerment, more children requiring protection and education, more persons with disabilities needing support, and more families struggling to access healthcare and legal assistance.',
    'To expand our impact and serve more people, we invite Government agencies, CSR partners, philanthropic organizations, foundations, and individual donors to join hands with us.',
  ],
  helpList: [
    'Strengthen and expand our Old Age Home services.',
    'Provide shelter and support for persons with disabilities.',
    'Organize free medical camps and healthcare initiatives.',
    'Empower women and girls through self-defence and skill development programmes.',
    'Conduct child protection, legal awareness, and educational programmes.',
    'Promote environmental sustainability through tree plantation and community awareness.',
    'Create sustainable livelihood opportunities for disadvantaged communities.',
  ],
  closing:
    'Every contributionâ€”whether financial, material, technical, or voluntaryâ€”directly supports meaningful change in the lives of those who need it most. Together, we can build a compassionate, inclusive, and empowered society where no one is left behind.',
  ctaQuote: 'Your Support Can Transform Lives and Build a Better Tomorrow.',
};

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export const GALLERY_CATEGORIES = [
  'All',
  'Old Age Home',
  'Hair Donation',
  'Healthcare & Camps',
  'Blood Donation',
  'Women & Self-Defence',
  'Child & Education',
  'Environment',
  'Disaster Relief',
  'Livelihood & Sports',
  'Offices & Team',
  'Awards & Media',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'PCDS Old Age Home Inmates & Meal Care',
    category: 'Old Age Home',
    image: '/assets/pcds-gallery/PCDS_Old_Age_Home_Meal_Care_Enhanced.jpg',
    caption: 'Providing compassionate shelter, nutritious daily meals, and medical care for 25 resident senior citizens.',
  },
  {
    id: 'g2',
    title: 'Senior Citizen Daily Care & Healthcare',
    category: 'Old Age Home',
    image: '/assets/pcds-gallery/Senior_Citizen_Daily_Care_Enhanced.jpg',
    caption: 'Regular geriatric health check-ups and loving emotional companionship for elderly residents.',
  },
  {
    id: 'g3',
    title: 'Joined in Old Age Homes Care',
    category: 'Old Age Home',
    image: '/assets/pcds-gallery/Joined_in_Old_Age_Homes_Enhanced.jpg',
    caption: 'Rescuing and welcoming homeless and vulnerable elders into a safe, dignified home.',
  },
  {
    id: 'g4',
    title: 'Community Elder Care & Welfare Support',
    category: 'Old Age Home',
    image: '/assets/pcds-gallery/Community-Elder-Care-in-Bengaluru.png',
    caption: 'Dedicated shelter, daily care schedules, and compassionate elder assistance.',
  },
  {
    id: 'g5',
    title: 'Senior Citizens Gathering Beneath PCDS Banner',
    category: 'Old Age Home',
    image: '/assets/pcds-real/elderly-gathering-banner.png',
    caption: 'Over 46+ senior citizens supported since inception with safe residential shelter in Guntur.',
  },
  {
    id: 'g6',
    title: 'Hospital Corridor Care Team & Patient Support',
    category: 'Old Age Home',
    image: '/assets/pcds-gallery/Hospital-Corridor-Care-Team-and-Patient.png',
    caption: 'Supporting elderly residents and underserved patients with hospital care and assistance.',
  },
  {
    id: 'g7',
    title: 'Voluntary Hair Donation Camp for Cancer Wigs',
    category: 'Hair Donation',
    image: '/assets/pcds-gallery/Voluntary_Hair_Donation_Camp_Enhanced.jpg',
    caption: '17 voluntary donors contributed hair to prepare custom wigs for underprivileged cancer patients.',
  },
  {
    id: 'g8',
    title: 'Hair Donation Camp & Donor Appreciation',
    category: 'Hair Donation',
    image: '/assets/pcds-gallery/Hair_Donation_Camp_Enhanced.png',
    caption: 'Restoring dignity, beauty, and emotional strength to women undergoing chemotherapy.',
  },
  {
    id: 'g9',
    title: 'Six Smiles, One Hair Donation Mission',
    category: 'Hair Donation',
    image: '/assets/pcds-gallery/Six-Smiles-One-Hair-Donation-Mission.png',
    caption: 'Brave donors smiling together after contributing hair for cancer patients.',
  },
  {
    id: 'g10',
    title: 'Hair Donation Journey: Before, During & After',
    category: 'Hair Donation',
    image: '/assets/pcds-gallery/Hair-Donation-Journey_-Before-During-After.png',
    caption: 'Step-by-step voluntary hair donation journey restoring hope for cancer survivors.',
  },
  {
    id: 'g11',
    title: 'Hair Donation Drive & Certificates',
    category: 'Hair Donation',
    image: '/assets/pcds-gallery/Hair_Donation_Enhanced.jpg',
    caption: 'Recognizing generous youth and women volunteers with Certificates of Appreciation.',
  },
  {
    id: 'g12',
    title: 'Way2News Feature: Hair Donation Journey',
    category: 'Hair Donation',
    image: '/assets/pcds-gallery/Way2News-Hair-Donation-Journey.png',
    caption: 'Media coverage highlighting PCDS voluntary hair donation camps for cancer patients.',
  },
  {
    id: 'g13',
    title: 'Free Community Health & Medical Camp',
    category: 'Healthcare & Camps',
    image: '/assets/pcds-gallery/Medical_Camp_Enhanced.jpg',
    caption: 'Delivering free clinical check-ups, diagnostics, and essential medicines to underserved families.',
  },
  {
    id: 'g14',
    title: 'Specialized Medical Consultation Drive',
    category: 'Healthcare & Camps',
    image: '/assets/pcds-gallery/Medical_Camp_1_Enhanced.jpg',
    caption: 'Expert medical consultations with volunteer doctors across 5 Free Medical Camps in Guntur.',
  },
  {
    id: 'g15',
    title: 'Sakshi News Feature: Free Eye & Health Camp',
    category: 'Healthcare & Camps',
    image: '/assets/pcds-gallery/Sakshi_Eye_Camp_Enhanced.png',
    caption: 'Press recognition for PCDS free eye screening and community healthcare camps.',
  },
  {
    id: 'g16',
    title: 'Community Eye Screening Camp Coverage',
    category: 'Healthcare & Camps',
    image: '/assets/pcds-gallery/Paper_Cutting_Eye_Camp_Enhanced.png',
    caption: 'On-site vision check-ups, spectacles support, and prescriptions for elderly residents.',
  },
  {
    id: 'g17',
    title: 'ECG & Cardiac Screening Medical Camp',
    category: 'Healthcare & Camps',
    image: '/assets/pcds-real/medical-camp-ecg.png',
    caption: 'Providing preventive ECG screenings and vitals monitoring for senior citizens and villagers.',
  },
  {
    id: 'g18',
    title: 'Voluntary Blood Donation Drive',
    category: 'Blood Donation',
    image: '/assets/pcds-gallery/Voluntary_Blood_Donation_Drive_Enhanced.jpg',
    caption: 'Organized 7 Blood Donation Camps in partnership with the Indian Red Cross Society, Guntur.',
  },
  {
    id: 'g19',
    title: 'Indian Red Cross Blood Donation Camp',
    category: 'Blood Donation',
    image: '/assets/pcds-gallery/Indian-Red-Cross-Blood-Donation-Camp.png',
    caption: 'Volunteers donating blood on World Blood Donor Day to save emergency lives.',
  },
  {
    id: 'g20',
    title: 'Self-Defence Workshop for College Girls',
    category: 'Women & Self-Defence',
    image: '/assets/pcds-gallery/Self_Defence_Workshop_Enhanced.jpg',
    caption: 'Trained 320 girls and women in practical martial arts self-protection at B.H.H. Degree College.',
  },
  {
    id: 'g21',
    title: 'Martial Arts & Personal Safety Training',
    category: 'Women & Self-Defence',
    image: '/assets/pcds-gallery/Martial_Arts_Personal_Safety_Training_Enhanced.png',
    caption: 'Empowering women with confidence, physical techniques, and emergency response training.',
  },
  {
    id: 'g22',
    title: 'Women Empowerment & Rights Literacy',
    category: 'Women & Self-Defence',
    image: '/assets/pcds-gallery/Women_Empowerment_Rights_Literacy_Enhanced.jpg',
    caption: 'Workshops promoting gender equality, rights awareness, and women leadership.',
  },
  {
    id: 'g23',
    title: 'International Women’s Day Celebrations',
    category: 'Women & Self-Defence',
    image: '/assets/pcds-gallery/Womens_Day_Celebrations_Enhanced.jpg',
    caption: 'Celebrating women achievers, community leaders, and self-help empowerment.',
  },
  {
    id: 'g24',
    title: 'Newspaper Feature: Self-Defence Training',
    category: 'Women & Self-Defence',
    image: '/assets/pcds-gallery/Newspaper_Self_Defence_Enhanced.png',
    caption: 'Press coverage of PCDS self-defence workshops across schools and colleges in Guntur.',
  },
  {
    id: 'g25',
    title: 'Sparsha Counselling Centre Awareness',
    category: 'Women & Self-Defence',
    image: '/assets/pcds-real/sparsha-banner.png',
    caption: 'Confidential non-clinical mental health counselling and guidance for women and adolescent girls.',
  },
  {
    id: 'g26',
    title: 'Sparsha Telugu Mental Health Poster',
    category: 'Women & Self-Defence',
    image: '/assets/pcds-real/sparsha-telugu-poster.png',
    caption: 'Telugu awareness outreach for women and adolescent girls counselling support.',
  },
  {
    id: 'g27',
    title: 'District Awareness Campaign in Schools',
    category: 'Child & Education',
    image: '/assets/pcds-gallery/District-Awareness-Campaign-Classroom-Collage.png',
    caption: 'Reached 3,000+ students with POCSO Act, Childline 1098, and 112 safety education.',
  },
  {
    id: 'g28',
    title: 'National Youth Day & Student Empowerment',
    category: 'Child & Education',
    image: '/assets/pcds-gallery/Youth_Day_Enhanced.png',
    caption: 'Inspiring youth leadership, civic responsibility, and education across Guntur district.',
  },
  {
    id: 'g29',
    title: 'Community Event Group Photo Beneath Banner',
    category: 'Child & Education',
    image: '/assets/pcds-gallery/Community-Event-Group-Photo-in-Front-of-Banner.png',
    caption: 'Students, volunteers, and dignitaries uniting for community awareness and child welfare.',
  },
  {
    id: 'g30',
    title: 'Women & Children Support at Shakti Sadan',
    category: 'Child & Education',
    image: '/assets/pcds-real/women-children-shakti-sadan.png',
    caption: 'Supporting women and children with shelter, counselling, and empowerment programmes.',
  },
  {
    id: 'g31',
    title: 'Public Park Cleanliness & Gardening',
    category: 'Environment',
    image: '/assets/pcds-gallery/Public_Park_Cleanliness_Gardening_Enhanced.png',
    caption: 'Volunteers and students uniting for Swachh Bharat park cleaning and sustainability.',
  },
  {
    id: 'g32',
    title: 'Green School Environmental Awareness Drive',
    category: 'Environment',
    image: '/assets/pcds-gallery/Green-School-Environmental-Awareness-Drive.png',
    caption: 'Educating students on tree plantation, plastic reduction, and green school campuses.',
  },
  {
    id: 'g33',
    title: 'Tree Plantation Ceremony in Andhra Pradesh',
    category: 'Environment',
    image: '/assets/pcds-real/tree-planting-ceremony.png',
    caption: '6,515+ saplings planted across rural and urban Guntur with community participation.',
  },
  {
    id: 'g34',
    title: 'Dry Ration Kit Distribution (COVID-19)',
    category: 'Disaster Relief',
    image: '/assets/pcds-gallery/Dry_Ration_Kit_Distribution_Enhanced_HD.jpg',
    caption: '4,708+ families provided with comprehensive dry ration kits during pandemic lockdowns.',
  },
  {
    id: 'g35',
    title: 'Community Food Distribution Courtyard',
    category: 'Disaster Relief',
    image: '/assets/pcds-gallery/Community-Food-Distribution-Courtyard.png',
    caption: '12,574 free hot meals served to stranded migrant workers and underprivileged families.',
  },
  {
    id: 'g36',
    title: 'Community Supply Distribution Event',
    category: 'Disaster Relief',
    image: '/assets/pcds-gallery/Community-Supply-Distribution-Event.png',
    caption: 'Distributing essential groceries, hygiene kits, and relief supplies to vulnerable households.',
  },
  {
    id: 'g37',
    title: 'Masked Community Aid Distribution Lane',
    category: 'Disaster Relief',
    image: '/assets/pcds-gallery/Masked-Community-Aid-Distribution-Lane.png',
    caption: 'Door-to-door emergency relief and mask distribution in containment neighbourhoods.',
  },
  {
    id: 'g38',
    title: 'Nighttime Emergency Food Distribution',
    category: 'Disaster Relief',
    image: '/assets/pcds-gallery/Masked-Community-Food-Distribution-at-Night.png',
    caption: 'Serving hot meals and water to highway travellers and daily wage workers at night.',
  },
  {
    id: 'g39',
    title: 'Nighttime Community Relief Drive',
    category: 'Disaster Relief',
    image: '/assets/pcds-gallery/Nighttime-Relief-Distribution-in-India.png',
    caption: 'Round-the-clock humanitarian relief, food packets, and essential aid across Guntur.',
  },
  {
    id: 'g40',
    title: 'Youth Sports & Athletic Meets',
    category: 'Livelihood & Sports',
    image: '/assets/pcds-gallery/Youth_Sports_Athletic_Meets_Enhanced.jpg',
    caption: 'Organizing block-level youth sports tournaments to promote fitness and positive leadership.',
  },
  {
    id: 'g41',
    title: 'Certificate Handover at Nehru Yuva Kendra',
    category: 'Livelihood & Sports',
    image: '/assets/pcds-gallery/Certificate-Handover-at-Nehru-Yuva-Kendra.png',
    caption: 'Recognizing youth volunteers and athletes in partnership with Nehru Yuva Kendra, Guntur.',
  },
  {
    id: 'g42',
    title: 'Sewing Machine Distribution Coverage',
    category: 'Livelihood & Sports',
    image: '/assets/pcds-gallery/Telugu-Newspaper-Sewing-Machine-Distribution.png',
    caption: 'Empowering homemakers with sewing machines and vocational tailoring self-employment.',
  },
  {
    id: 'g43',
    title: 'Mana Herolu — Community Heroes Recognition',
    category: 'Livelihood & Sports',
    image: '/assets/pcds-gallery/Mana_Herolu_Enhanced.jpg',
    caption: 'Honoring dedicated community volunteers, writers, and social service leaders.',
  },
  {
    id: 'g44',
    title: 'PCDS Society Registered Headquarters',
    category: 'Offices & Team',
    image: '/assets/pcds-gallery/PCDS_Registered_Headquarters_Enhanced.jpg',
    caption: 'Registered headquarters and central coordination center in Sangadi Gunta Area, Guntur.',
  },
  {
    id: 'g45',
    title: 'PCDS Field Office & Community Hall',
    category: 'Offices & Team',
    image: '/assets/pcds-gallery/PCDS_Field_Office_Community_Hall_Enhanced.jpg',
    caption: 'Field operations office coordinating healthcare, old age care, and legal aid campaigns.',
  },
  {
    id: 'g46',
    title: 'Indian Certificate Presentation Ceremony',
    category: 'Awards & Media',
    image: '/assets/pcds-gallery/Indian-Certificate-Presentation-Ceremony.png',
    caption: 'Formal presentation of service certificates to volunteers and community partners.',
  },
  {
    id: 'g47',
    title: 'Collectorate Guntur Award Ceremony',
    category: 'Awards & Media',
    image: '/assets/pcds-gallery/Collectorate-Guntur-Award-Ceremony.png',
    caption: 'Honored at the Guntur District Collectorate for exemplary community service.',
  },
  {
    id: 'g48',
    title: 'Newspaper Appreciation & Swachh Bharat Awards',
    category: 'Awards & Media',
    image: '/assets/pcds-gallery/Newspaper_Appreciation_Awards_Enhanced.png',
    caption: 'Press recognition of PCDS receiving awards for social welfare and cleanliness drives.',
  },
  {
    id: 'g49',
    title: 'Community Service Press Cutting',
    category: 'Awards & Media',
    image: '/assets/pcds-gallery/News_Paper_Cutting_Enhanced.png',
    caption: 'Local media highlighting Prajwala Society’s continuous humanitarian outreach in Guntur.',
  },
  {
    id: 'g50',
    title: 'Telugu Newspaper Award Clipping',
    category: 'Awards & Media',
    image: '/assets/pcds-gallery/Telugu-Newspaper-Award-Clipping.png',
    caption: 'Telugu press feature celebrating PCDS awards and district-level social impact.',
  },
];
