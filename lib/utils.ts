import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { customAlphabet } from 'nanoid';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// TODO: Add sharability later on
export const nanoid = customAlphabet(
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  7
);

export function normalizeText(input: string): string {
  // Replace multiple spaces with a single space
  let normalized = input.replace(/\s+/g, ' ');
  // Replace multiple line breaks with a single line break
  normalized = normalized.replace(/\n+/g, '\n');
  // Trim leading/trailing whitespace
  return normalized.trim();
}

// Updated to support both PDF and image uploads
export const uploaderOptions = {
  apiKey: 'free', // Using the free tier
  maxFileCount: 1,
  // Support both PDFs and images
  mimeTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/gif'],
  editor: { images: { crop: false } },
  styles: {
    colors: {
      primary: '#000',
    },
  },
  locale: {
    orDragDropFile: 'Your file is automatically deleted after 24h',
    uploadFileBtn: 'Upload your Resume (PDF or Image)',
  },
};
