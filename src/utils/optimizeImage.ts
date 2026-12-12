import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

export const IMAGE_CACHE_DIR = path.join(
  process.cwd(),
  'node_modules',
  '.cache',
  'lauravicgal-images'
);
export const IMAGE_URL_PREFIX = '/_images/';

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

// Shared across Vite SSR modules and Astro build hooks in the same Node process
// so astro:build:done copies only the variants emitted during this build.
const globalStore = globalThis as typeof globalThis & {
  __lauravicgalOptimizedFiles?: Set<string>;
};

export function getEmittedImageFiles(): Set<string> {
  if (!globalStore.__lauravicgalOptimizedFiles) {
    globalStore.__lauravicgalOptimizedFiles = new Set<string>();
  }
  return globalStore.__lauravicgalOptimizedFiles;
}

export interface OptimizedImageResult {
  isOptimized: boolean;
  src: string;
  srcset?: string;
  avifSrcset?: string;
  webpSrcset?: string;
  width?: number;
  height?: number;
}

export interface OptimizeOptions {
  widths?: number[];
  avifQuality?: number;
  webpQuality?: number;
  fallbackQuality?: number;
}

function slugifyBaseName(filePath: string): string {
  const base = path.basename(filePath, path.extname(filePath));
  const ascii = base
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ascii || 'image';
}

function resolvePublicImagePath(src: string): string | null {
  if (!src || !src.startsWith('/') || src.startsWith('//')) {
    return null;
  }

  let decoded: string;
  try {
    decoded = decodeURIComponent(src);
  } catch {
    decoded = src;
  }

  const ext = path.extname(decoded).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(ext)) {
    return null;
  }

  const publicDir = path.resolve(process.cwd(), 'public');
  const fullPath = path.resolve(publicDir, decoded.replace(/^\/+/, ''));
  if (!fullPath.startsWith(publicDir + path.sep)) {
    return null;
  }

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return fullPath;
}

async function ensureVariant(
  inputBuffer: Buffer,
  fileName: string,
  width: number,
  format: 'avif' | 'webp' | 'jpeg' | 'png',
  quality: number
): Promise<string> {
  fs.mkdirSync(IMAGE_CACHE_DIR, { recursive: true });
  const outPath = path.join(IMAGE_CACHE_DIR, fileName);

  if (!fs.existsSync(outPath)) {
    const pipeline = sharp(inputBuffer)
      .rotate()
      .resize({ width, withoutEnlargement: true });

    let outputBuffer: Buffer;
    if (format === 'avif') {
      // effort: 2 balances strong AVIF compression with fast Netlify build times
      outputBuffer = await pipeline.avif({ quality, effort: 2 }).toBuffer();
    } else if (format === 'webp') {
      outputBuffer = await pipeline.webp({ quality }).toBuffer();
    } else if (format === 'png') {
      outputBuffer = await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer();
    } else {
      outputBuffer = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
    }

    const tmpPath = `${outPath}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp`;
    fs.writeFileSync(tmpPath, outputBuffer);
    fs.renameSync(tmpPath, outPath);
  }

  getEmittedImageFiles().add(fileName);
  return `${IMAGE_URL_PREFIX}${fileName}`;
}

const inflightCache = new Map<string, Promise<OptimizedImageResult>>();

export async function optimizePublicImage(
  src: string,
  options: OptimizeOptions = {}
): Promise<OptimizedImageResult> {
  const fullPath = resolvePublicImagePath(src);
  if (!fullPath) {
    return { isOptimized: false, src };
  }

  const widths = options.widths && options.widths.length > 0 ? options.widths : [400, 800, 1200];
  const avifQuality = options.avifQuality ?? 58;
  const webpQuality = options.webpQuality ?? 80;
  const fallbackQuality = options.fallbackQuality ?? 82;

  const cacheKey = `${fullPath}|${widths.join(',')}|${avifQuality}|${webpQuality}|${fallbackQuality}`;
  const existing = inflightCache.get(cacheKey);
  if (existing) {
    return existing;
  }

  const task = (async (): Promise<OptimizedImageResult> => {
    const inputBuffer = fs.readFileSync(fullPath);
    const hash = crypto.createHash('sha256').update(inputBuffer).digest('hex').slice(0, 10);
    const metadata = await sharp(inputBuffer).metadata();

    if (!metadata.width || !metadata.height) {
      return { isOptimized: false, src };
    }

    // EXIF orientations 5-8 rotate 90/270 degrees, swapping visual width and height.
    const swapsAxes = (metadata.orientation ?? 1) >= 5 && (metadata.orientation ?? 1) <= 8;
    const naturalWidth = swapsAxes ? metadata.height : metadata.width;
    const naturalHeight = swapsAxes ? metadata.width : metadata.height;

    const maxRequested = Math.max(...widths);
    const targetWidths = Array.from(
      new Set([
        ...widths.filter((w) => w < naturalWidth),
        Math.min(naturalWidth, maxRequested),
      ])
    ).sort((a, b) => a - b);

    const slug = slugifyBaseName(fullPath);
    const usePngFallback = metadata.format === 'png' && Boolean(metadata.hasAlpha);
    const fallbackFormat: 'jpeg' | 'png' = usePngFallback ? 'png' : 'jpeg';
    const fallbackExt = usePngFallback ? 'png' : 'jpg';

    const avifEntries: string[] = [];
    const webpEntries: string[] = [];
    const fallbackEntries: string[] = [];
    let defaultSrc = src;

    await Promise.all(
      targetWidths.map(async (w) => {
        const [avifUrl, webpUrl, fallbackUrl] = await Promise.all([
          ensureVariant(inputBuffer, `${slug}-${hash}-${w}w.avif`, w, 'avif', avifQuality),
          ensureVariant(inputBuffer, `${slug}-${hash}-${w}w.webp`, w, 'webp', webpQuality),
          ensureVariant(
            inputBuffer,
            `${slug}-${hash}-${w}w.${fallbackExt}`,
            w,
            fallbackFormat,
            fallbackQuality
          ),
        ]);
        avifEntries.push(`${avifUrl} ${w}w`);
        webpEntries.push(`${webpUrl} ${w}w`);
        fallbackEntries.push(`${fallbackUrl} ${w}w`);
        if (w === targetWidths[targetWidths.length - 1]) {
          defaultSrc = fallbackUrl;
        }
      })
    );

    const sortByWidth = (entries: string[]) =>
      entries.sort((a, b) => {
        const aw = Number(a.split(' ').pop()?.replace('w', '') ?? 0);
        const bw = Number(b.split(' ').pop()?.replace('w', '') ?? 0);
        return aw - bw;
      });

    const largestWidth = targetWidths[targetWidths.length - 1];
    const scaledHeight = Math.round((naturalHeight / naturalWidth) * largestWidth);

    return {
      isOptimized: true,
      src: defaultSrc,
      srcset: sortByWidth(fallbackEntries).join(', '),
      avifSrcset: sortByWidth(avifEntries).join(', '),
      webpSrcset: sortByWidth(webpEntries).join(', '),
      width: largestWidth,
      height: scaledHeight,
    };
  })();

  inflightCache.set(cacheKey, task);
  return task;
}

export async function optimizeOgImage(src: string): Promise<string> {
  const fullPath = resolvePublicImagePath(src);
  if (!fullPath) {
    return src;
  }

  const inputBuffer = fs.readFileSync(fullPath);
  const hash = crypto.createHash('sha256').update(inputBuffer).digest('hex').slice(0, 10);
  const slug = slugifyBaseName(fullPath);
  const fileName = `${slug}-${hash}-og.jpg`;
  return ensureVariant(inputBuffer, fileName, 1200, 'jpeg', 82);
}
