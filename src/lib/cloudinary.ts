// Image Upload Utility for Prajwala Admin Panel
// Preserves original file quality, dimensions, and aspect ratio across Cloudinary and Supabase Storage.

import { supabase } from './supabaseClient';

export interface CloudinaryUploadResult {
  secure_url: string;
  public_id: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  storage_provider?: 'cloudinary' | 'supabase';
}

export const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'likt5gb5';
export const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default';

export const SUPPORTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
];
export const MAX_IMAGE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

/**
 * Read natural pixel dimensions of an image file without modifying or compressing it.
 */
export async function getImageDimensions(
  file: File | Blob
): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const timer = setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
      resolve({ width: 0, height: 0 });
    }, 2000);

    const img = new Image();
    img.onload = () => {
      clearTimeout(timer);
      const result = { width: img.naturalWidth || 0, height: img.naturalHeight || 0 };
      URL.revokeObjectURL(objectUrl);
      resolve(result);
    };
    img.onerror = () => {
      clearTimeout(timer);
      URL.revokeObjectURL(objectUrl);
      resolve({ width: 0, height: 0 });
    };
    img.src = objectUrl;
  });
}

function getFileExtension(file: File | Blob): string {
  if (file instanceof File && file.name.includes('.')) {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext && /^[a-z0-9]+$/.test(ext)) return ext;
  }
  const mime = (file.type || '').toLowerCase();
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  if (mime === 'image/gif') return 'gif';
  if (mime === 'image/avif') return 'avif';
  return 'jpg';
}

/**
 * Upload the ORIGINAL image file without any destructive compression or resizing.
 * Attempts Cloudinary first, then falls back to Supabase Storage (`pcds-media` bucket).
 * Throws an explicit error if both storage providers fail (never hides failures).
 */
export async function uploadToCloudinary(
  file: File | Blob,
  folder: string = 'prajwala/general'
): Promise<CloudinaryUploadResult> {
  if (file.type && !SUPPORTED_IMAGE_TYPES.includes(file.type.toLowerCase())) {
    throw new Error(
      `Unsupported image format (${file.type}). Please upload JPG, PNG, WebP, GIF, or AVIF.`
    );
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error(
      `Image file is too large (${(file.size / (1024 * 1024)).toFixed(2)} MB). Maximum allowed size is 15 MB.`
    );
  }

  const dimensions = await getImageDimensions(file);
  const ext = getFileExtension(file);
  let lastError = 'Storage upload failed.';

  const tryCloudinary = async (): Promise<CloudinaryUploadResult | null> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('folder', folder);

    const endpoint = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await response.json();
      if (response.ok && !data.error && data.secure_url) {
        return {
          secure_url: data.secure_url,
          public_id: data.public_id,
          width: data.width || dimensions.width,
          height: data.height || dimensions.height,
          format: data.format || ext,
          bytes: data.bytes || file.size,
          storage_provider: 'cloudinary',
        };
      }
      if (data?.error?.message) {
        lastError = `Cloudinary: ${data.error.message}`;
      }
    } catch (err: any) {
      clearTimeout(timer);
      if (err?.name === 'AbortError') {
        lastError = 'Image upload timed out. Please check your internet connection and retry.';
      } else if (err?.message) {
        lastError = err.message;
      }
    }
    return null;
  };

  const trySupabase = async (): Promise<CloudinaryUploadResult | null> => {
    try {
      const cleanFolder = folder.replace(/^\/+|\/+$/g, '');
      const filePath = `${cleanFolder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const uploadPromise = supabase.storage
        .from('pcds-media')
        .upload(filePath, file, {
          contentType: file.type || 'image/jpeg',
          cacheControl: '31536000',
          upsert: false,
        });
      const timeoutPromise = new Promise<{ error: Error }>((resolve) =>
        setTimeout(() => resolve({ error: new Error('Supabase Storage upload timed out.') }), 20000)
      );
      const res: any = await Promise.race([uploadPromise, timeoutPromise]);
      if (!res?.error) {
        const { data: pub } = supabase.storage.from('pcds-media').getPublicUrl(filePath);
        if (pub?.publicUrl) {
          return {
            secure_url: pub.publicUrl,
            public_id: filePath,
            width: dimensions.width,
            height: dimensions.height,
            format: ext,
            bytes: file.size,
            storage_provider: 'supabase',
          };
        }
      } else if (res.error?.message) {
        lastError = `Storage: ${res.error.message}`;
      }
    } catch (err: any) {
      if (err?.message) lastError = err.message;
    }
    return null;
  };

  const cloudRes = await tryCloudinary();
  if (cloudRes) return cloudRes;

  const supaRes = await trySupabase();
  if (supaRes) return supaRes;

  throw new Error(
    `${lastError} Please verify network connectivity and storage configuration.`
  );
}

/**
 * Generate an optimized Cloudinary thumbnail or responsive image URL
 */
export function getOptimizedImageUrl(
  urlOrPublicId: string,
  options?: { width?: number; height?: number; crop?: string; quality?: string }
): string {
  if (!urlOrPublicId) return '';
  if (urlOrPublicId.startsWith('/') || urlOrPublicId.startsWith('data:')) {
    return urlOrPublicId;
  }

  // If already full cloudinary URL
  if (urlOrPublicId.includes('cloudinary.com')) {
    if (!options) return urlOrPublicId;
    const parts = urlOrPublicId.split('/upload/');
    if (parts.length === 2) {
      const transform = [
        options.width ? `w_${options.width}` : '',
        options.height ? `h_${options.height}` : '',
        options.crop ? `c_${options.crop}` : 'c_fill',
        options.quality ? `q_${options.quality}` : 'q_auto',
        'f_auto',
      ]
        .filter(Boolean)
        .join(',');
      return `${parts[0]}/upload/${transform}/${parts[1]}`;
    }
    return urlOrPublicId;
  }

  // If only public_id was passed
  const transform = [
    options?.width ? `w_${options.width}` : '',
    options?.height ? `h_${options.height}` : '',
    options?.crop ? `c_${options.crop}` : 'c_fill',
    'q_auto',
    'f_auto',
  ]
    .filter(Boolean)
    .join(',');

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transform}/${urlOrPublicId}`;
}
