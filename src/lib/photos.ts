// The photos. A file in src/assets/photos/ named after its place (ostrava, madonna, sakura, proc) appears on the page;
// until it is there, the place stays a tinted box. Astro turns the photo into WebP at build time.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

export const photo = (name: string): ImageMetadata | undefined =>
  Object.entries(files).find(([file]) => file.split('/').pop()?.replace(/\.\w+$/, '') === name)?.[1].default;
