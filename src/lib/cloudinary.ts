// Image Upload Utility for Prajwala Admin Panel
// Tries Cloudinary first, then Supabase Storage, then optimized compressed Data URL fallback

import { supabase } from './supabaseClient';

export interface CloudinaryUploadResult {
  secure_url: string;
  public_id: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
}

export const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'likt5gb5';
export const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default';

let cloudinaryUnsignedUnavailable = false;
let supabaseBucketUnavailable = false;

/**
 * Compress and resize an image file in-browser with a hard 1.5s safety timeout
 * so canvas/Image decoding can never hang the UI.
 */
async function compressImageToDataUrl(
  file: File | Blob,
  maxWidth = 900,
  quality = 0.78
): Promise<{ dataUrl: string; blob: Blob; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const rawDataUrl = reader.result as string;
      const timer = setTimeout(() => {
        resolve({ dataUrl: rawDataUrl, blob: file, width: 0, height: 0 });
      }, 1500);

      const img = new Image();
      img.onerror = () => {
        clearTimeout(timer);
        resolve({ dataUrl: rawDataUrl, blob: file, width: 0, height: 0 });
      };
      img.onload = () => {
        clearTimeout(timer);
        try {
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve({ dataUrl: rawDataUrl, blob: file, width, height });
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          let resolved = false;
          const blobTimer = setTimeout(() => {
            if (!resolved) {
              resolved = true;
              resolve({ dataUrl, blob: file, width, height });
            }
          }, 400);
          canvas.toBlob(
            (b) => {
              if (!resolved) {
                resolved = true;
                clearTimeout(blobTimer);
                resolve({ dataUrl, blob: b || file, width, height });
              }
            },
            'image/jpeg',
            quality
          );
        } catch {
          resolve({ dataUrl: rawDataUrl, blob: file, width: 0, height: 0 });
        }
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Upload an image file quickly: compresses in-browser, attempts Cloudinary & Supabase
 * in parallel with a 1.5s cap, and returns immediately with the URL or compressed image.
 */
export async function uploadToCloudinary(
  file: File | Blob,
  folder: string = 'prajwala/general'
): Promise<CloudinaryUploadResult> {
  const compressed = await compressImageToDataUrl(file);

  const tryCloudinary = async (): Promise<CloudinaryUploadResult | null> => {
    if (cloudinaryUnsignedUnavailable) return null;
    const formData = new FormData();
    formData.append('file', compressed.blob);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('folder', folder);

    const endpoint = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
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
          width: data.width,
          height: data.height,
          format: data.format,
          bytes: data.bytes,
        };
      }
      if (data.error?.message?.includes('whitelisted for unsigned uploads')) {
        cloudinaryUnsignedUnavailable = true;
      }
    } catch {
      clearTimeout(timer);
    }
    return null;
  };

  const trySupabase = async (): Promise<CloudinaryUploadResult | null> => {
    if (supabaseBucketUnavailable) return null;
    try {
      const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
      const uploadPromise = supabase.storage
        .from('pcds-media')
        .upload(filePath, compressed.blob, { contentType: 'image/jpeg', upsert: true });
      const timeoutPromise = new Promise<{ error: Error }>((resolve) =>
        setTimeout(() => resolve({ error: new Error('timeout') }), 1500)
      );
      const res: any = await Promise.race([uploadPromise, timeoutPromise]);
      if (!res?.error) {
        const { data: pub } = supabase.storage.from('pcds-media').getPublicUrl(filePath);
        if (pub?.publicUrl) {
          return {
            secure_url: pub.publicUrl,
            public_id: filePath,
            width: compressed.width,
            height: compressed.height,
            format: 'jpeg',
          };
        }
      } else {
        supabaseBucketUnavailable = true;
      }
    } catch {
      supabaseBucketUnavailable = true;
    }
    return null;
  };

  const [cloudRes, supaRes] = await Promise.all([tryCloudinary(), trySupabase()]);
  if (cloudRes) return cloudRes;
  if (supaRes) return supaRes;

  return {
    secure_url: compressed.dataUrl,
    public_id: `${folder}/local-${Date.now()}`,
    width: compressed.width,
    height: compressed.height,
    format: 'jpeg',
    bytes: compressed.dataUrl.length,
  };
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
