import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { put } from '@vercel/blob';

const PRIVATE_ROOT = path.join(process.cwd(), 'private', 'uploads');
const PUBLIC_UPLOAD_ROOT = path.join(process.cwd(), 'public', 'uploads');
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

function hasBlobToken(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const MIME_TO_EXT: Record<string, string> = {
  'application/pdf': '.pdf',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

export interface SavedPrivateFile {
  relativePath: string;
  originalName: string;
  mimeType: string;
}

/**
 * Saves an uploaded File into Vercel Private Blob (when configured)
 * or into a private local directory outside /public.
 */
export async function savePrivateDocument(
  file: File,
  folder: string = 'provider-docs'
): Promise<SavedPrivateFile> {
  if (file.size === 0) {
    throw new Error(`Uploaded file "${file.name}" is empty`);
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(`File "${file.name}" exceeds the 5MB size limit`);
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(
      `Unsupported file type "${file.type}" for "${file.name}". Allowed: PDF, JPG, PNG, WEBP`
    );
  }

  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
  const ext =
    MIME_TO_EXT[file.type] ||
    path.extname(file.name).toLowerCase() ||
    '.bin';
  const uniqueName = `${Date.now()}-${crypto.randomBytes(12).toString('hex')}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (hasBlobToken()) {
    const blob = await put(`private/${safeFolder}/${uniqueName}`, buffer, {
      access: 'private',
      contentType: file.type,
      addRandomSuffix: false,
    });
    return {
      relativePath: blob.url,
      originalName: file.name,
      mimeType: file.type,
    };
  }

  if (process.env.VERCEL) {
    return {
      relativePath: `data:${file.type};base64,${buffer.toString('base64')}`,
      originalName: file.name,
      mimeType: file.type,
    };
  }

  const targetDir = path.join(PRIVATE_ROOT, safeFolder);
  await mkdir(targetDir, { recursive: true });
  const fullPath = path.join(targetDir, uniqueName);
  await writeFile(fullPath, buffer);

  return {
    relativePath: `${safeFolder}/${uniqueName}`,
    originalName: file.name,
    mimeType: file.type,
  };
}

/**
 * Reads a private document safely, supporting both Vercel Private Blob URLs
 * and local private files (with path traversal protection).
 */
export async function readPrivateDocument(relativePath: string): Promise<Buffer> {
  if (relativePath.startsWith('data:')) {
    const commaIdx = relativePath.indexOf(',');
    const base64 = commaIdx >= 0 ? relativePath.slice(commaIdx + 1) : '';
    return Buffer.from(base64, 'base64');
  }

  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    const headers: HeadersInit = {};
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      headers.Authorization = `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`;
    }
    const res = await fetch(relativePath, { cache: 'no-store', headers });
    if (!res.ok) {
      throw new Error(`Failed to fetch stored document (${res.status})`);
    }
    return Buffer.from(await res.arrayBuffer());
  }

  const resolved = path.resolve(PRIVATE_ROOT, relativePath);
  if (!resolved.startsWith(path.resolve(PRIVATE_ROOT))) {
    throw new Error('Invalid document path');
  }
  return readFile(resolved);
}

/**
 * Saves a public profile/lab image as a data URL on Vercel
 * (compatible with Private Blob stores) or into /public/uploads locally.
 */
export async function savePublicPhoto(
  file: File,
  folder: string = 'provider-photos'
): Promise<string> {
  if (file.size === 0) {
    throw new Error(`Uploaded photo "${file.name}" is empty`);
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(`Photo "${file.name}" exceeds the 5MB size limit`);
  }
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    throw new Error(
      `Unsupported image type "${file.type}" for "${file.name}". Allowed: JPG, PNG, WEBP`
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  if (hasBlobToken() || process.env.VERCEL) {
    return `data:${file.type};base64,${buffer.toString('base64')}`;
  }

  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
  const targetDir = path.join(PUBLIC_UPLOAD_ROOT, safeFolder);
  await mkdir(targetDir, { recursive: true });

  const ext = MIME_TO_EXT[file.type] || path.extname(file.name).toLowerCase() || '.jpg';
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const fullPath = path.join(targetDir, uniqueName);
  await writeFile(fullPath, buffer);

  return `/uploads/${safeFolder}/${uniqueName}`;
}
