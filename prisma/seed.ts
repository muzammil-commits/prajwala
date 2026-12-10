import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';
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
} from '../src/data/pcdsData';
import { INITIAL_HERO_SLIDES, INITIAL_SPONSORS } from '../src/data/cmsDefaults';

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  if (ext === '.avif') return 'image/avif';
  return 'image/jpeg';
}

export interface SeedSummary {
  dryRun: boolean;
  heroSlides: number;
  activities: number;
  galleryItems: number;
  governingBody: number;
  implementationTeam: number;
  advisoryTeam: number;
  sponsors: number;
  impactMetrics: number;
  settings: number;
  mediaAssets: number;
  adminUsers: number;
}

export async function runSeed(
  prisma: PrismaClient,
  options: { dryRun?: boolean } = {}
): Promise<SeedSummary> {
  const dryRun = Boolean(options.dryRun);

  const summary: SeedSummary = {
    dryRun,
    heroSlides: INITIAL_HERO_SLIDES.length,
    activities: ACTIVITIES.length,
    galleryItems: GALLERY_ITEMS.length,
    governingBody: GOVERNING_BODY.length,
    implementationTeam: IMPLEMENTATION_TEAM.length,
    advisoryTeam: ADVISORY_TEAM.length,
    sponsors: INITIAL_SPONSORS.length,
    impactMetrics: IMPACT_METRICS.length,
    settings: 4,
    mediaAssets: 0,
    adminUsers: 4,
  };

  const publicDir = path.resolve(process.cwd(), 'public');
  const pcdsRealDir = path.join(publicDir, 'assets', 'pcds-real');
  const realFiles = fs.existsSync(pcdsRealDir)
    ? fs.readdirSync(pcdsRealDir).filter((f) => /\.(png|jpe?g|webp|gif|avif)$/i.test(f))
    : [];
  summary.mediaAssets = realFiles.length;

  if (dryRun) {
    console.log('[DRY-RUN] Would seed/backfill the following records into MySQL via Prisma:');
    console.table(summary);
    return summary;
  }

  // 1. Seed default Admin accounts (preserves existing passwordHash if already created)
  const adminAccounts = [
    { id: 'admin-1', email: 'admin@prajwala.org', pass: 'Prajwala@2026', fullName: 'Prajwala Master Administrator' },
    { id: 'admin-2', email: 'prajwala.guntur@gmail.com', pass: 'Prajwala@2026', fullName: 'Prajwala Guntur Admin' },
    { id: 'admin-3', email: 'muzam@admedtech.com', pass: 'Prajwala@2026', fullName: 'Prajwala Technical Admin' },
    { id: 'admin-4', email: 'admin', pass: 'admin123', fullName: 'Prajwala Administrator' },
  ];
  for (const acc of adminAccounts) {
    await prisma.adminUser.upsert({
      where: { email: acc.email },
      update: { fullName: acc.fullName },
      create: {
        id: acc.id,
        email: acc.email,
        passwordHash: hashPassword(acc.pass),
        fullName: acc.fullName,
        role: 'super_admin',
      },
    });
  }

  // 2. Hero Slides
  for (const s of INITIAL_HERO_SLIDES) {
    await prisma.heroSlide.upsert({
      where: { id: s.id },
      update: {},
      create: {
        id: s.id,
        eyebrow: s.eyebrow,
        title: s.title,
        badge: s.badge,
        tagline: s.tagline,
        motto: s.motto,
        description: s.description,
        desktopBg: s.desktop_bg,
        mobileBg: s.mobile_bg,
        alt: s.alt,
        displayOrder: s.display_order,
        isActive: s.is_active,
      },
    });
  }

  // 3. Activities (13 canonical programs)
  for (let i = 0; i < ACTIVITIES.length; i++) {
    const a = ACTIVITIES[i];
    await prisma.activity.upsert({
      where: { slug: a.slug },
      update: {
        image: a.image,
        galleryImagesJson: JSON.stringify(a.galleryImages || []),
      },
      create: {
        id: a.slug,
        slug: a.slug,
        title: a.title,
        shortTitle: a.shortTitle,
        category: a.category,
        summary: a.summary,
        fullDescriptionJson: JSON.stringify(a.fullDescription || []),
        image: a.image,
        galleryImagesJson: JSON.stringify(a.galleryImages || []),
        highlightsJson: JSON.stringify(a.highlights || []),
        metricsJson: JSON.stringify(a.metrics || []),
        displayOrder: i + 1,
        isActive: true,
      },
    });
  }

  // 4. Gallery Items (50 canonical items)
  for (let i = 0; i < GALLERY_ITEMS.length; i++) {
    const g = GALLERY_ITEMS[i];
    await prisma.galleryItem.upsert({
      where: { id: g.id },
      update: {
        title: g.title,
        category: g.category,
        image: g.image,
        caption: g.caption || '',
        displayOrder: i + 1,
        isActive: true,
      },
      create: {
        id: g.id,
        title: g.title,
        category: g.category,
        image: g.image,
        caption: g.caption || '',
        displayOrder: i + 1,
        isActive: true,
      },
    });
  }

  // 5. Governing Body
  for (let i = 0; i < GOVERNING_BODY.length; i++) {
    const m = GOVERNING_BODY[i] as { id?: string; position: string; responsibility: string };
    const id = m.id || `gov-${i + 1}`;
    await prisma.governingBodyMember.upsert({
      where: { id },
      update: {},
      create: {
        id,
        position: m.position,
        responsibility: m.responsibility,
        displayOrder: i + 1,
        isActive: true,
      },
    });
  }

  // 6. Implementation Team
  for (let i = 0; i < IMPLEMENTATION_TEAM.length; i++) {
    const t = IMPLEMENTATION_TEAM[i] as {
      id?: string;
      role?: string;
      description?: string;
      position?: string;
      responsibility?: string;
    };
    const id = t.id || `imp-${i + 1}`;
    await prisma.implementationTeamMember.upsert({
      where: { id },
      update: {},
      create: {
        id,
        role: t.role || t.position || `Team Role ${i + 1}`,
        description: t.description || t.responsibility || '',
        displayOrder: i + 1,
        isActive: true,
      },
    });
  }

  // 7. Advisory Team
  for (let i = 0; i < ADVISORY_TEAM.length; i++) {
    const a = ADVISORY_TEAM[i] as {
      id?: string;
      name: string;
      designation: string;
      role: string;
      image?: string;
    };
    const id = a.id || `adv-${i + 1}`;
    await prisma.advisoryMember.upsert({
      where: { id },
      update: {},
      create: {
        id,
        name: a.name,
        designation: a.designation,
        role: a.role,
        image: a.image || '/assets/logo/pcds-logo.png',
        displayOrder: i + 1,
        isActive: true,
      },
    });
  }

  // 8. Sponsors & Partners
  for (const sp of INITIAL_SPONSORS) {
    await prisma.sponsorPartner.upsert({
      where: { id: sp.id },
      update: {},
      create: {
        id: sp.id,
        name: sp.name,
        category: sp.category,
        branch: sp.branch,
        tagline: sp.tagline,
        description: sp.description,
        logo: sp.logo,
        highlightsJson: JSON.stringify(sp.highlights || []),
        displayOrder: sp.display_order,
        isActive: sp.is_active,
      },
    });
  }

  // 9. Impact Metrics
  for (let i = 0; i < IMPACT_METRICS.length; i++) {
    const m = IMPACT_METRICS[i];
    await prisma.impactMetric.upsert({
      where: { id: m.id },
      update: {},
      create: {
        id: m.id,
        number: m.number,
        suffix: m.suffix || '',
        label: m.label,
        detail: m.detail || '',
        iconName: m.iconName || 'Award',
        displayOrder: parseInt(m.id, 10) || i + 1,
        isActive: true,
      },
    });
  }

  // 10. Website Settings
  const settingsEntries = [
    { key: 'org_info', value: JSON.stringify(ORG_INFO) },
    { key: 'about_text', value: JSON.stringify(ABOUT_TEXT) },
    { key: 'vision_mission_values', value: JSON.stringify(VISION_MISSION_VALUES) },
    { key: 'objectives', value: JSON.stringify(OBJECTIVES) },
  ];
  for (const s of settingsEntries) {
    await prisma.websiteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: { key: s.key, value: s.value },
    });
  }

  // 11. Backfill local pcds-real raw PNG files into MediaAsset table (exact original bytes)
  for (const fileName of realFiles) {
    const fullPath = path.join(pcdsRealDir, fileName);
    const id = `seed-${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const existing = await prisma.mediaAsset.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) {
      const buf = fs.readFileSync(fullPath);
      await prisma.mediaAsset.create({
        data: {
          id,
          fileName,
          mimeType: getMimeType(fullPath),
          bytes: buf.length,
          folder: 'pcds-real',
          data: buf,
        },
      });
    }
  }

  return summary;
}

// Run when executed directly via CLI (`npx tsx prisma/seed.ts [--dry-run]`)
const isCli =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  path.resolve(process.argv[1]).endsWith(path.join('prisma', 'seed.ts'));

if (isCli) {
  const dryRun = process.argv.includes('--dry-run');
  const prisma = new PrismaClient();
  runSeed(prisma, { dryRun })
    .then((res) => {
      console.log(dryRun ? 'Dry-run complete.' : 'Seed/backfill complete:', res);
      return prisma.$disconnect();
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      return prisma.$disconnect().finally(() => process.exit(1));
    });
}
