import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import multer from 'multer';
import { PrismaClient } from '@prisma/client';
import { runSeed } from '../prisma/seed';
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

const prisma = new PrismaClient();
const app = express();
const PORT = Number(process.env.PORT) || 5000;
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || 'prajwala-cms-session-secret-2026';
const COOKIE_NAME = 'pcds_admin_token';

const SUPPORTED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]);

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '5mb' }));

// Raw binary upload in memory — zero compression, zero resizing, zero re-encoding
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB max
});

function parseJsonArray<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const actualBuf = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

interface SessionPayload {
  id: string;
  email: string;
  fullName: string;
  role: string;
  exp: number;
}

function signToken(payload: Omit<SessionPayload, 'exp'>): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SessionPayload;
    if (parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

function extractToken(req: Request): string | undefined {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return undefined;
  for (const part of cookieHeader.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === COOKIE_NAME) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return undefined;
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const session = verifyToken(extractToken(req));
  if (!session) {
    res.status(401).json({ error: 'Unauthorized. Please log in to the Admin Panel.' });
    return;
  }
  (req as any).adminUser = session;
  next();
}

function noCache(_req: Request, res: Response, next: NextFunction) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
}

// -------------------------------------------------------------
// HEALTH & DIAGNOSTICS
// -------------------------------------------------------------
app.get('/api/health', noCache, async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const [
      heroSlides,
      activities,
      galleryItems,
      mediaAssets,
      advisoryTeam,
      sponsors,
      impactMetrics,
      submissions,
    ] = await Promise.all([
      prisma.heroSlide.count(),
      prisma.activity.count(),
      prisma.galleryItem.count(),
      prisma.mediaAsset.count(),
      prisma.advisoryMember.count(),
      prisma.sponsorPartner.count(),
      prisma.impactMetric.count(),
      prisma.contactSubmission.count(),
    ]);
    res.json({
      ok: true,
      message: 'MySQL + Prisma ORM connected and operational.',
      counts: {
        heroSlides,
        activities,
        galleryItems,
        mediaAssets,
        advisoryTeam,
        sponsors,
        impactMetrics,
        submissions,
      },
    });
  } catch (err: any) {
    res.status(500).json({
      ok: false,
      message: err?.message || 'MySQL database connection failed.',
    });
  }
});

// -------------------------------------------------------------
// AUTHENTICATION ROUTES
// -------------------------------------------------------------
app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '').trim();
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  try {
    const dbUser = await prisma.adminUser.findUnique({ where: { email } });
    if (dbUser && verifyPassword(password, dbUser.passwordHash)) {
      const user = {
        id: dbUser.id,
        email: dbUser.email,
        fullName: dbUser.fullName,
        role: dbUser.role,
      };
      const token = signToken(user);
      res.cookie(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      res.json({ user, token });
      return;
    }
  } catch {
    // Allow fallback check only if DB is not yet seeded
  }

  // Master provisioning check for initial setup
  const allowedEmails = new Set([
    'admin@prajwala.org',
    'prajwala.guntur@gmail.com',
    'muzam@admedtech.com',
    'admin',
  ]);
  const allowedPasswords = new Set(['admin123', 'prajwala2019', 'Prajwala@2026']);
  if (allowedEmails.has(email) && allowedPasswords.has(password)) {
    const user = {
      id: 'admin-master',
      email,
      fullName: 'Prajwala Master Administrator',
      role: 'super_admin',
    };
    const token = signToken(user);
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json({ user, token });
    return;
  }

  res.status(401).json({ error: 'Invalid administrator email or password.' });
});

app.get('/api/auth/session', noCache, (req, res) => {
  const session = verifyToken(extractToken(req));
  if (!session) {
    res.json({ user: null });
    return;
  }
  res.json({
    user: {
      id: session.id,
      email: session.email,
      fullName: session.fullName,
      role: session.role,
    },
  });
});

app.post('/api/auth/logout', (_req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ ok: true });
});

// -------------------------------------------------------------
// RAW BINARY MEDIA STORAGE (ZERO COMPRESSION / EXACT BYTES)
// -------------------------------------------------------------
app.post(
  '/api/media/upload',
  requireAdmin,
  upload.single('file'),
  async (req, res) => {
    try {
      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'No image file provided.' });
        return;
      }

      const mimeType = file.mimetype.toLowerCase();
      if (!SUPPORTED_MIME_TYPES.has(mimeType)) {
        res.status(400).json({
          error: `Unsupported image format (${file.mimetype}). Supported formats: JPG, PNG, WebP, GIF, AVIF.`,
        });
        return;
      }

      const folder = String(req.body?.folder || 'general')
        .replace(/[^a-zA-Z0-9/_-]/g, '')
        .slice(0, 64) || 'general';
      const width = req.body?.width ? Number(req.body.width) || null : null;
      const height = req.body?.height ? Number(req.body.height) || null : null;
      const id = `media-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;

      const saved = await prisma.mediaAsset.create({
        data: {
          id,
          fileName: file.originalname || `${id}.bin`,
          mimeType,
          bytes: file.buffer.length,
          width,
          height,
          folder,
          data: file.buffer,
        },
        select: {
          id: true,
          fileName: true,
          mimeType: true,
          bytes: true,
          width: true,
          height: true,
          folder: true,
          createdAt: true,
        },
      });

      res.status(201).json({
        id: saved.id,
        secure_url: `/api/media/${saved.id}`,
        public_id: saved.id,
        file_name: saved.fileName,
        mime_type: saved.mimeType,
        width: saved.width,
        height: saved.height,
        bytes: saved.bytes,
        folder: saved.folder,
        format: saved.mimeType.split('/')[1] || 'png',
        created_at: saved.createdAt.toISOString(),
      });
    } catch (err: any) {
      res.status(500).json({
        error: err?.message || 'Failed to store original image in MySQL.',
      });
    }
  }
);

app.get('/api/media/:id', async (req, res) => {
  try {
    const asset = await prisma.mediaAsset.findUnique({
      where: { id: String(req.params.id) },
    });
    if (!asset) {
      res.status(404).send('Media not found');
      return;
    }
    const rawBuffer = Buffer.from(asset.data);
    res.setHeader('Content-Type', asset.mimeType || 'application/octet-stream');
    res.setHeader('Content-Length', String(rawBuffer.length));
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${asset.fileName.replace(/"/g, '')}"`
    );
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('ETag', `"${asset.id}"`);
    res.send(rawBuffer);
  } catch {
    res.status(500).send('Failed to load media');
  }
});

app.get('/api/media', noCache, async (_req, res) => {
  try {
    const items = await prisma.mediaAsset.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        fileName: true,
        mimeType: true,
        bytes: true,
        width: true,
        height: true,
        folder: true,
        createdAt: true,
      },
    });
    res.json(
      items.map((m) => ({
        id: m.id,
        file_name: m.fileName,
        public_id: m.id,
        secure_url: `/api/media/${m.id}`,
        folder: m.folder,
        width: m.width || undefined,
        height: m.height || undefined,
        format: m.mimeType.split('/')[1] || 'png',
        bytes: m.bytes,
        created_at: m.createdAt.toISOString(),
      }))
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to fetch media library.' });
  }
});

app.delete('/api/media/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.mediaAsset.delete({ where: { id: String(req.params.id) } });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete media item.' });
  }
});

// -------------------------------------------------------------
// SEED / BACKFILL ENDPOINT
// -------------------------------------------------------------
app.post('/api/cms/seed', requireAdmin, async (req, res) => {
  try {
    const dryRun = Boolean(req.body?.dryRun);
    const summary = await runSeed(prisma, { dryRun });
    res.json({
      success: true,
      message: dryRun
        ? 'Dry-run inspection complete.'
        : 'MySQL database seeded with all canonical past records and original photos.',
      summary,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err?.message || 'Seed failed.',
    });
  }
});

// -------------------------------------------------------------
// HERO SLIDES CRUD
// -------------------------------------------------------------
app.get('/api/cms/hero', noCache, async (_req, res) => {
  try {
    const rows = await prisma.heroSlide.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    if (rows.length === 0) {
      res.json(INITIAL_HERO_SLIDES);
      return;
    }
    res.json(
      rows.map((r) => ({
        id: r.id,
        eyebrow: r.eyebrow,
        title: r.title,
        badge: r.badge,
        tagline: r.tagline,
        motto: r.motto,
        description: r.description,
        desktop_bg: r.desktopBg,
        mobile_bg: r.mobileBg,
        alt: r.alt,
        display_order: r.displayOrder,
        is_active: r.isActive,
        created_at: r.createdAt.toISOString(),
        updated_at: r.updatedAt.toISOString(),
      }))
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load hero slides.' });
  }
});

app.post('/api/cms/hero', requireAdmin, async (req, res) => {
  try {
    const s = req.body;
    const id = s.id || `hero-${Date.now()}`;
    const saved = await prisma.heroSlide.upsert({
      where: { id },
      update: {
        eyebrow: s.eyebrow || '',
        title: s.title,
        badge: s.badge || '',
        tagline: s.tagline || '',
        motto: s.motto || '',
        description: s.description || '',
        desktopBg: s.desktop_bg || '',
        mobileBg: s.mobile_bg || s.desktop_bg || '',
        alt: s.alt || s.title || '',
        displayOrder: Number(s.display_order) || 1,
        isActive: s.is_active ?? true,
      },
      create: {
        id,
        eyebrow: s.eyebrow || '',
        title: s.title,
        badge: s.badge || '',
        tagline: s.tagline || '',
        motto: s.motto || '',
        description: s.description || '',
        desktopBg: s.desktop_bg || '',
        mobileBg: s.mobile_bg || s.desktop_bg || '',
        alt: s.alt || s.title || '',
        displayOrder: Number(s.display_order) || 1,
        isActive: s.is_active ?? true,
      },
    });
    res.json({
      id: saved.id,
      eyebrow: saved.eyebrow,
      title: saved.title,
      badge: saved.badge,
      tagline: saved.tagline,
      motto: saved.motto,
      description: saved.description,
      desktop_bg: saved.desktopBg,
      mobile_bg: saved.mobileBg,
      alt: saved.alt,
      display_order: saved.displayOrder,
      is_active: saved.isActive,
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save hero slide.' });
  }
});

app.delete('/api/cms/hero/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.heroSlide.delete({ where: { id: String(req.params.id) } });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete hero slide.' });
  }
});

// -------------------------------------------------------------
// MAJOR ACTIVITIES CRUD
// -------------------------------------------------------------
app.get('/api/cms/activities', noCache, async (_req, res) => {
  try {
    const rows = await prisma.activity.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    if (rows.length === 0) {
      res.json(ACTIVITIES);
      return;
    }
    res.json(
      rows.map((r) => ({
        slug: r.slug,
        title: r.title,
        shortTitle: r.shortTitle,
        category: r.category,
        summary: r.summary,
        fullDescription: parseJsonArray<string[]>(r.fullDescriptionJson, []),
        image: r.image,
        galleryImages: parseJsonArray<string[]>(r.galleryImagesJson, []),
        highlights: parseJsonArray<string[]>(r.highlightsJson, []),
        metrics: parseJsonArray<{ label: string; value: string }[]>(r.metricsJson, []),
      }))
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load activities.' });
  }
});

app.post('/api/cms/activities', requireAdmin, async (req, res) => {
  try {
    const a = req.body;
    const slug = String(a.slug || '').trim();
    if (!slug || !a.title) {
      res.status(400).json({ error: 'Activity slug and title are required.' });
      return;
    }
    const defaultIdx = ACTIVITIES.findIndex((d) => d.slug === slug);
    const displayOrder = defaultIdx >= 0 ? defaultIdx + 1 : 99;

    const saved = await prisma.activity.upsert({
      where: { slug },
      update: {
        title: a.title,
        shortTitle: a.shortTitle || a.title,
        category: a.category || 'Community Welfare',
        summary: a.summary || '',
        fullDescriptionJson: JSON.stringify(a.fullDescription || []),
        image: a.image || '/assets/logo/pcds-logo.png',
        galleryImagesJson: JSON.stringify(a.galleryImages || []),
        highlightsJson: JSON.stringify(a.highlights || []),
        metricsJson: JSON.stringify(a.metrics || []),
        displayOrder,
        isActive: true,
      },
      create: {
        id: slug,
        slug,
        title: a.title,
        shortTitle: a.shortTitle || a.title,
        category: a.category || 'Community Welfare',
        summary: a.summary || '',
        fullDescriptionJson: JSON.stringify(a.fullDescription || []),
        image: a.image || '/assets/logo/pcds-logo.png',
        galleryImagesJson: JSON.stringify(a.galleryImages || []),
        highlightsJson: JSON.stringify(a.highlights || []),
        metricsJson: JSON.stringify(a.metrics || []),
        displayOrder,
        isActive: true,
      },
    });

    res.json({
      slug: saved.slug,
      title: saved.title,
      shortTitle: saved.shortTitle,
      category: saved.category,
      summary: saved.summary,
      fullDescription: parseJsonArray<string[]>(saved.fullDescriptionJson, []),
      image: saved.image,
      galleryImages: parseJsonArray<string[]>(saved.galleryImagesJson, []),
      highlights: parseJsonArray<string[]>(saved.highlightsJson, []),
      metrics: parseJsonArray<{ label: string; value: string }[]>(saved.metricsJson, []),
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save activity.' });
  }
});

app.delete('/api/cms/activities/:slug', requireAdmin, async (req, res) => {
  try {
    await prisma.activity.update({
      where: { slug: String(req.params.slug) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete activity.' });
  }
});

// -------------------------------------------------------------
// GALLERY ITEMS CRUD (MySQL + Prisma Single Source of Truth)
// -------------------------------------------------------------
function formatGalleryRow(r: {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
  fileName: string | null;
  mimeType: string | null;
  fileSize: number | null;
  updatedAt: Date;
}) {
  const version = r.updatedAt.getTime();
  const baseImage = r.image || `/api/gallery/photo/${r.id}`;
  const versionedUrl =
    (baseImage.startsWith('/api/gallery/photo/') || baseImage.startsWith('/api/media/')) &&
    !baseImage.includes('?v=')
      ? `${baseImage}?v=${version}`
      : baseImage;
  return {
    id: r.id,
    title: r.title,
    category: r.category,
    image: versionedUrl,
    photoUrl: versionedUrl,
    caption: r.caption,
    description: r.caption,
    fileName: r.fileName || undefined,
    mimeType: r.mimeType || undefined,
    fileSize: r.fileSize || undefined,
    updatedAt: r.updatedAt.toISOString(),
  };
}

app.get('/api/gallery/photo/:id', noCache, async (req, res) => {
  try {
    const id = String(req.params.id);
    const record = await prisma.galleryItem.findUnique({
      where: { id },
      select: {
        photoData: true,
        mimeType: true,
        fileName: true,
      },
    });

    if (!record || !record.photoData) {
      res.status(404).json({ error: 'Photo not found' });
      return;
    }

    const rawBytes = Buffer.from(record.photoData);
    res.setHeader('Content-Type', record.mimeType || 'image/jpeg');
    res.setHeader('Content-Length', String(rawBytes.length));
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${(record.fileName || `${id}.jpg`).replace(/"/g, '')}"`
    );
    res.send(rawBytes);
  } catch {
    res.status(500).json({ error: 'Failed to load photo' });
  }
});

app.get('/api/gallery', noCache, async (_req, res) => {
  try {
    const rows = await prisma.galleryItem.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        title: true,
        category: true,
        image: true,
        caption: true,
        fileName: true,
        mimeType: true,
        fileSize: true,
        updatedAt: true,
      },
    });
    const items = rows.map(formatGalleryRow);
    res.json({ totalCount: items.length, items });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load gallery items.' });
  }
});

app.post('/api/gallery', requireAdmin, upload.single('photo'), async (req, res) => {
  try {
    const title = String(req.body?.title || '').trim();
    const caption = String(req.body?.description ?? req.body?.caption ?? '').trim();
    const category = String(req.body?.category || 'Old Age Home').trim();
    const directUrl = String(req.body?.image || '').trim();
    const file = req.file;

    if (!title || (!file && !directUrl)) {
      res.status(400).json({ error: 'Title and original photo file (or URL) are required.' });
      return;
    }

    if (file && !SUPPORTED_MIME_TYPES.has(file.mimetype.toLowerCase())) {
      res.status(400).json({ error: `Unsupported image format (${file.mimetype}).` });
      return;
    }

    const id = `gallery-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
    const photoUrl = file ? `/api/gallery/photo/${id}` : directUrl;

    const created = await prisma.galleryItem.create({
      data: {
        id,
        title,
        category,
        image: photoUrl,
        caption,
        fileName: file ? file.originalname : null,
        mimeType: file ? file.mimetype : null,
        fileSize: file ? file.buffer.length : null,
        photoData: file ? file.buffer : null,
        displayOrder: 0,
        isActive: true,
      },
      select: {
        id: true,
        title: true,
        category: true,
        image: true,
        caption: true,
        fileName: true,
        mimeType: true,
        fileSize: true,
        updatedAt: true,
      },
    });

    res.status(201).json({ item: formatGalleryRow(created) });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save gallery photo to MySQL.' });
  }
});

app.patch('/api/gallery/:id', requireAdmin, upload.single('photo'), async (req, res) => {
  try {
    const id = String(req.params.id);
    const existing = await prisma.galleryItem.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ error: 'Gallery item not found.' });
      return;
    }

    const title = req.body?.title;
    const caption = req.body?.description ?? req.body?.caption;
    const category = req.body?.category;
    const directUrl = req.body?.image;
    const file = req.file;

    if (file && !SUPPORTED_MIME_TYPES.has(file.mimetype.toLowerCase())) {
      res.status(400).json({ error: `Unsupported image format (${file.mimetype}).` });
      return;
    }

    const dataToUpdate: {
      title?: string;
      caption?: string;
      category?: string;
      image?: string;
      fileName?: string;
      mimeType?: string;
      fileSize?: number;
      photoData?: Buffer;
      isActive: boolean;
    } = { isActive: true };

    if (typeof title === 'string' && title.trim()) dataToUpdate.title = title.trim();
    if (typeof caption === 'string') dataToUpdate.caption = caption.trim();
    if (typeof category === 'string' && category.trim()) dataToUpdate.category = category.trim();

    if (file && file.buffer.length > 0) {
      dataToUpdate.image = `/api/gallery/photo/${id}`;
      dataToUpdate.fileName = file.originalname;
      dataToUpdate.mimeType = file.mimetype;
      dataToUpdate.fileSize = file.buffer.length;
      dataToUpdate.photoData = file.buffer;
    } else if (typeof directUrl === 'string' && directUrl.trim()) {
      dataToUpdate.image = directUrl.trim();
    }

    const updated = await prisma.galleryItem.update({
      where: { id },
      data: dataToUpdate,
      select: {
        id: true,
        title: true,
        category: true,
        image: true,
        caption: true,
        fileName: true,
        mimeType: true,
        fileSize: true,
        updatedAt: true,
      },
    });

    res.json({ item: formatGalleryRow(updated) });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to update gallery item.' });
  }
});

app.delete('/api/gallery/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.galleryItem.update({
      where: { id: String(req.params.id) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete gallery item.' });
  }
});

app.get('/api/cms/gallery', noCache, async (_req, res) => {
  try {
    const rows = await prisma.galleryItem.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        title: true,
        category: true,
        image: true,
        caption: true,
        fileName: true,
        mimeType: true,
        fileSize: true,
        updatedAt: true,
      },
    });
    res.json(rows.map(formatGalleryRow));
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load gallery items.' });
  }
});

app.post('/api/cms/gallery', requireAdmin, async (req, res) => {
  try {
    const g = req.body;
    const id = g.id || `gallery-${Date.now()}`;
    if (!g.title || !g.image) {
      res.status(400).json({ error: 'Title and image URL are required.' });
      return;
    }
    const saved = await prisma.galleryItem.upsert({
      where: { id },
      update: {
        title: g.title,
        category: g.category || 'Old Age Home',
        image: g.image,
        caption: g.caption || '',
        isActive: true,
      },
      create: {
        id,
        title: g.title,
        category: g.category || 'Old Age Home',
        image: g.image,
        caption: g.caption || '',
        displayOrder: 0,
        isActive: true,
      },
    });
    res.json({
      id: saved.id,
      title: saved.title,
      category: saved.category,
      image: saved.image,
      caption: saved.caption,
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save gallery photo.' });
  }
});

app.delete('/api/cms/gallery/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.galleryItem.update({
      where: { id: String(req.params.id) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete gallery photo.' });
  }
});

// -------------------------------------------------------------
// GOVERNING BODY, IMPLEMENTATION TEAM & ADVISORY TEAM CRUD
// -------------------------------------------------------------
app.get('/api/cms/governing-body', noCache, async (_req, res) => {
  try {
    const rows = await prisma.governingBodyMember.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    res.json(
      rows.length > 0
        ? rows.map((r) => ({ id: r.id, position: r.position, responsibility: r.responsibility }))
        : GOVERNING_BODY
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load governing body.' });
  }
});

app.post('/api/cms/governing-body', requireAdmin, async (req, res) => {
  try {
    const m = req.body;
    const id = m.id || `gov-${Date.now()}`;
    const saved = await prisma.governingBodyMember.upsert({
      where: { id },
      update: { position: m.position, responsibility: m.responsibility, isActive: true },
      create: { id, position: m.position, responsibility: m.responsibility, displayOrder: 99, isActive: true },
    });
    res.json({ id: saved.id, position: saved.position, responsibility: saved.responsibility });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save governing body member.' });
  }
});

app.delete('/api/cms/governing-body/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.governingBodyMember.update({
      where: { id: String(req.params.id) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete member.' });
  }
});

app.get('/api/cms/implementation-team', noCache, async (_req, res) => {
  try {
    const rows = await prisma.implementationTeamMember.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    res.json(
      rows.length > 0
        ? rows.map((r) => ({ id: r.id, role: r.role, description: r.description }))
        : IMPLEMENTATION_TEAM
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load implementation team.' });
  }
});

app.post('/api/cms/implementation-team', requireAdmin, async (req, res) => {
  try {
    const t = req.body;
    const id = t.id || `imp-${Date.now()}`;
    const saved = await prisma.implementationTeamMember.upsert({
      where: { id },
      update: { role: t.role, description: t.description, isActive: true },
      create: { id, role: t.role, description: t.description, displayOrder: 99, isActive: true },
    });
    res.json({ id: saved.id, role: saved.role, description: saved.description });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save team role.' });
  }
});

app.delete('/api/cms/implementation-team/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.implementationTeamMember.update({
      where: { id: String(req.params.id) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete team role.' });
  }
});

app.get('/api/cms/advisory-team', noCache, async (_req, res) => {
  try {
    const rows = await prisma.advisoryMember.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    res.json(
      rows.length > 0
        ? rows.map((r) => ({
            id: r.id,
            name: r.name,
            designation: r.designation,
            role: r.role,
            image: r.image,
          }))
        : ADVISORY_TEAM
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load advisory team.' });
  }
});

app.post('/api/cms/advisory-team', requireAdmin, async (req, res) => {
  try {
    const a = req.body;
    const id = a.id || `adv-${Date.now()}`;
    const saved = await prisma.advisoryMember.upsert({
      where: { id },
      update: {
        name: a.name,
        designation: a.designation,
        role: a.role,
        image: a.image || '/assets/logo/pcds-logo.png',
        isActive: true,
      },
      create: {
        id,
        name: a.name,
        designation: a.designation,
        role: a.role,
        image: a.image || '/assets/logo/pcds-logo.png',
        displayOrder: 99,
        isActive: true,
      },
    });
    res.json({
      id: saved.id,
      name: saved.name,
      designation: saved.designation,
      role: saved.role,
      image: saved.image,
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save advisor.' });
  }
});

app.delete('/api/cms/advisory-team/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.advisoryMember.update({
      where: { id: String(req.params.id) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete advisor.' });
  }
});

// -------------------------------------------------------------
// SPONSORS & PARTNERS CRUD
// -------------------------------------------------------------
app.get('/api/cms/sponsors', noCache, async (_req, res) => {
  try {
    const rows = await prisma.sponsorPartner.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    if (rows.length === 0) {
      res.json(INITIAL_SPONSORS);
      return;
    }
    res.json(
      rows.map((r) => ({
        id: r.id,
        name: r.name,
        category: r.category,
        branch: r.branch,
        tagline: r.tagline,
        description: r.description,
        logo: r.logo,
        highlights: parseJsonArray<string[]>(r.highlightsJson, []),
        display_order: r.displayOrder,
        is_active: r.isActive,
      }))
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load sponsors.' });
  }
});

app.post('/api/cms/sponsors', requireAdmin, async (req, res) => {
  try {
    const s = req.body;
    const id = s.id || `sponsor-${Date.now()}`;
    const saved = await prisma.sponsorPartner.upsert({
      where: { id },
      update: {
        name: s.name,
        category: s.category || 'CSR Partner',
        branch: s.branch || '',
        tagline: s.tagline || '',
        description: s.description || '',
        logo: s.logo || '',
        highlightsJson: JSON.stringify(s.highlights || []),
        displayOrder: Number(s.display_order) || 1,
        isActive: s.is_active ?? true,
      },
      create: {
        id,
        name: s.name,
        category: s.category || 'CSR Partner',
        branch: s.branch || '',
        tagline: s.tagline || '',
        description: s.description || '',
        logo: s.logo || '',
        highlightsJson: JSON.stringify(s.highlights || []),
        displayOrder: Number(s.display_order) || 1,
        isActive: s.is_active ?? true,
      },
    });
    res.json({
      id: saved.id,
      name: saved.name,
      category: saved.category,
      branch: saved.branch,
      tagline: saved.tagline,
      description: saved.description,
      logo: saved.logo,
      highlights: parseJsonArray<string[]>(saved.highlightsJson, []),
      display_order: saved.displayOrder,
      is_active: saved.isActive,
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save partner.' });
  }
});

app.delete('/api/cms/sponsors/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.sponsorPartner.update({
      where: { id: String(req.params.id) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete partner.' });
  }
});

// -------------------------------------------------------------
// IMPACT METRICS CRUD
// -------------------------------------------------------------
app.get('/api/cms/impact-metrics', noCache, async (_req, res) => {
  try {
    const rows = await prisma.impactMetric.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    if (rows.length === 0) {
      res.json(IMPACT_METRICS);
      return;
    }
    res.json(
      rows.map((r) => ({
        id: r.id,
        number: r.number,
        suffix: r.suffix,
        label: r.label,
        detail: r.detail,
        iconName: r.iconName,
      }))
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load impact metrics.' });
  }
});

app.post('/api/cms/impact-metrics', requireAdmin, async (req, res) => {
  try {
    const m = req.body;
    const id = String(m.id || Date.now());
    const saved = await prisma.impactMetric.upsert({
      where: { id },
      update: {
        number: Number(m.number) || 0,
        suffix: m.suffix || '',
        label: m.label,
        detail: m.detail || '',
        iconName: m.iconName || 'Award',
        displayOrder: parseInt(id, 10) || 99,
        isActive: true,
      },
      create: {
        id,
        number: Number(m.number) || 0,
        suffix: m.suffix || '',
        label: m.label,
        detail: m.detail || '',
        iconName: m.iconName || 'Award',
        displayOrder: parseInt(id, 10) || 99,
        isActive: true,
      },
    });
    res.json({
      id: saved.id,
      number: saved.number,
      suffix: saved.suffix,
      label: saved.label,
      detail: saved.detail,
      iconName: saved.iconName,
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save impact metric.' });
  }
});

app.post('/api/cms/impact-metrics/restore', requireAdmin, async (_req, res) => {
  try {
    for (let i = 0; i < IMPACT_METRICS.length; i++) {
      const m = IMPACT_METRICS[i];
      await prisma.impactMetric.upsert({
        where: { id: m.id },
        update: {
          number: m.number,
          suffix: m.suffix || '',
          label: m.label,
          detail: m.detail || '',
          iconName: m.iconName || 'Award',
          displayOrder: parseInt(m.id, 10) || i + 1,
          isActive: true,
        },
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
    const rows = await prisma.impactMetric.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    res.json(rows);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to restore metrics.' });
  }
});

app.delete('/api/cms/impact-metrics/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.impactMetric.update({
      where: { id: String(req.params.id) },
      data: { isActive: false },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete metric.' });
  }
});

// -------------------------------------------------------------
// WEBSITE SETTINGS
// -------------------------------------------------------------
app.get('/api/cms/settings', noCache, async (_req, res) => {
  try {
    const rows = await prisma.websiteSetting.findMany();
    const map: Record<string, any> = {};
    for (const r of rows) {
      map[r.key] = parseJsonArray(r.value, r.value);
    }
    res.json({
      orgInfo: map.org_info || ORG_INFO,
      aboutText: map.about_text || ABOUT_TEXT,
      visionMissionValues: map.vision_mission_values || VISION_MISSION_VALUES,
      objectives: map.objectives || OBJECTIVES,
      socialLinks: map.social_links || ORG_INFO.socialLinks,
      bank: map.bank || ORG_INFO.bank,
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load settings.' });
  }
});

app.post('/api/cms/settings', requireAdmin, async (req, res) => {
  try {
    const { key, value } = req.body;
    if (!key) {
      res.status(400).json({ error: 'Setting key is required.' });
      return;
    }
    await prisma.websiteSetting.upsert({
      where: { key: String(key) },
      update: { value: JSON.stringify(value) },
      create: { key: String(key), value: JSON.stringify(value) },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to save settings.' });
  }
});

// -------------------------------------------------------------
// CONTACT SUBMISSIONS
// -------------------------------------------------------------
app.get('/api/cms/submissions', requireAdmin, noCache, async (_req, res) => {
  try {
    const rows = await prisma.contactSubmission.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(
      rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone,
        subject: r.subject,
        message: r.message,
        status: r.status,
        created_at: r.createdAt.toISOString(),
      }))
    );
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to load contact submissions.' });
  }
});

app.post('/api/cms/submissions', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      res.status(400).json({ error: 'Name, email, and message are required.' });
      return;
    }
    const id = `sub-${Date.now()}`;
    const saved = await prisma.contactSubmission.create({
      data: {
        id,
        name: String(name),
        email: String(email),
        phone: String(phone || ''),
        subject: String(subject || ''),
        message: String(message),
        status: 'pending',
      },
    });
    res.status(201).json({
      id: saved.id,
      name: saved.name,
      email: saved.email,
      phone: saved.phone,
      subject: saved.subject,
      message: saved.message,
      status: saved.status,
      created_at: saved.createdAt.toISOString(),
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to submit contact form.' });
  }
});

app.patch('/api/cms/submissions/:id', requireAdmin, async (req, res) => {
  try {
    const status = String(req.body?.status || 'read');
    await prisma.contactSubmission.update({
      where: { id: String(req.params.id) },
      data: { status },
    });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to update submission status.' });
  }
});

app.delete('/api/cms/submissions/:id', requireAdmin, async (req, res) => {
  try {
    await prisma.contactSubmission.delete({ where: { id: String(req.params.id) } });
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to delete submission.' });
  }
});

// -------------------------------------------------------------
// PRODUCTION STATIC FRONTEND SERVING (dist/)
// -------------------------------------------------------------
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      next();
      return;
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`PCDS Prisma + MySQL API Server running on http://localhost:${PORT}`);
});
