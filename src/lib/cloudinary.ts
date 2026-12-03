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

/**
 * Compress and resize an image file in-browser so it can be stored reliably
 * in Supabase PostgreSQL / localStorage even if external upload presets are signed.
 */
async function compressImageToDataUrl(
  file: File | Blob,
  maxWidth = 1280,
  quality = 0.82
): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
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
          resolve({ dataUrl: reader.result as string, width, height });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve({ dataUrl, width, height });
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Upload an image file to Cloudinary, with automatic Supabase Storage & compressed Data URL fallback.
 * @param file The file or Blob to upload
 * @param folder Target folder inside Cloudinary (e.g. 'prajwala/hero')
 */
export async function uploadToCloudinary(
  file: File | Blob,
  folder: string = 'prajwala/general'
): Promise<CloudinaryUploadResult> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  formData.append('folder', folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
    });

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
  } catch (err) {
    console.warn('Cloudinary upload unavailable, using fallback storage:', err);
  }

  // Fallback 1: Try Supabase Storage bucket 'pcds-media'
  try {
    const ext = file instanceof File && file.name.includes('.')
      ? file.name.split('.').pop()
      : 'jpg';
    const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from('pcds-media')
      .upload(filePath, file, { upsert: true });

    if (!uploadError) {
      const { data: pub } = supabase.storage.from('pcds-media').getPublicUrl(filePath);
      if (pub?.publicUrl) {
        return {
          secure_url: pub.publicUrl,
          public_id: filePath,
          format: ext,
        };
      }
    }
  } catch (err) {
    console.warn('Supabase storage fallback unavailable, using compressed inline image:', err);
  }

  // Fallback 2: Client-side compressed JPEG Data URL (works 100% offline/without external bucket)
  const compressed = await compressImageToDataUrl(file);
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
