// Zero-Compression Original Media Upload Utility
// Uploads original binary file bytes directly to MySQL (via /api/media/upload) without resizing or re-encoding.

export interface MediaUploadResult {
  secure_url: string;
  public_id: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
}

export const SUPPORTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
];

export const MAX_IMAGE_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

export function getAdminAuthHeaders(): Record<string, string> {
  try {
    const token = localStorage.getItem('pcds_admin_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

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

/**
 * Upload the ORIGINAL image file directly to MySQL via /api/media/upload.
 * Preserves 100% of original bytes, MIME type, resolution, and visual clarity.
 */
export async function uploadMediaFile(
  file: File | Blob,
  folder: string = 'general'
): Promise<MediaUploadResult> {
  if (file.type && !SUPPORTED_IMAGE_TYPES.includes(file.type.toLowerCase())) {
    throw new Error(
      `Unsupported image format (${file.type}). Please upload JPG, PNG, WebP, GIF, or AVIF.`
    );
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error(
      `Image file is too large (${(file.size / (1024 * 1024)).toFixed(2)} MB). Maximum allowed size is 20 MB.`
    );
  }

  const dimensions = await getImageDimensions(file);
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  if (dimensions.width > 0) formData.append('width', String(dimensions.width));
  if (dimensions.height > 0) formData.append('height', String(dimensions.height));

  const response = await fetch('/api/media/upload', {
    method: 'POST',
    headers: {
      ...getAdminAuthHeaders(),
    },
    credentials: 'include',
    body: formData,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.secure_url) {
    throw new Error(
      data?.error || `Upload failed with status ${response.status}. Please ensure the backend & MySQL database are running.`
    );
  }

  return {
    secure_url: data.secure_url,
    public_id: data.public_id || data.id,
    width: data.width || dimensions.width,
    height: data.height || dimensions.height,
    format: data.format,
    bytes: data.bytes || file.size,
  };
}
