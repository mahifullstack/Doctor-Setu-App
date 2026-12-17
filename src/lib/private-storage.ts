import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const PRIVATE_ROOT = path.join(process.cwd(), 'private', 'uploads');
const PUBLIC_UPLOAD_ROOT = path.join(process.cwd(), 'public', 'uploads');
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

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
 * Saves an uploaded File into a private directory outside /public.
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
  const targetDir = path.join(PRIVATE_ROOT, safeFolder);
  await mkdir(targetDir, { recursive: true });

  const ext =
    MIME_TO_EXT[file.type] ||
    path.extname(file.name).toLowerCase() ||
    '.bin';
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const fullPath = path.join(targetDir, uniqueName);

  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(fullPath, buffer);

  return {
    relativePath: `${safeFolder}/${uniqueName}`,
    originalName: file.name,
    mimeType: file.type,
  };
}

/**
 * Reads a private document safely, preventing path traversal.
 */
export async function readPrivateDocument(relativePath: string): Promise<Buffer> {
  const resolved = path.resolve(PRIVATE_ROOT, relativePath);
  if (!resolved.startsWith(path.resolve(PRIVATE_ROOT))) {
    throw new Error('Invalid document path');
  }
  return readFile(resolved);
}

/**
 * Saves a public profile/lab image into /public/uploads and returns its URL path.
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

  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
  const targetDir = path.join(PUBLIC_UPLOAD_ROOT, safeFolder);
  await mkdir(targetDir, { recursive: true });

  const ext = MIME_TO_EXT[file.type] || path.extname(file.name).toLowerCase() || '.jpg';
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const fullPath = path.join(targetDir, uniqueName);

  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(fullPath, buffer);

  return `/uploads/${safeFolder}/${uniqueName}`;
}