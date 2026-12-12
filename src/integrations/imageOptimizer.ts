import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import {
  IMAGE_CACHE_DIR,
  IMAGE_URL_PREFIX,
  getEmittedImageFiles,
} from '../utils/optimizeImage';

const CONTENT_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
};

export function imageOptimizer(): AstroIntegration {
  return {
    name: 'lauravicgal-image-optimizer',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const urlPath = (req.url || '').split('?')[0];
          if (!urlPath.startsWith(IMAGE_URL_PREFIX)) {
            return next();
          }

          const fileName = path.basename(urlPath);
          const filePath = path.join(IMAGE_CACHE_DIR, fileName);
          if (!fs.existsSync(filePath)) {
            return next();
          }

          const ext = path.extname(fileName).toLowerCase();
          res.setHeader('Content-Type', CONTENT_TYPES[ext] || 'application/octet-stream');
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          fs.createReadStream(filePath).pipe(res);
        });
      },
      'astro:build:start': () => {
        getEmittedImageFiles().clear();
      },
      'astro:build:done': ({ dir, logger }) => {
        const outRoot = fileURLToPath(dir);
        const destDir = path.join(outRoot, '_images');
        const files = getEmittedImageFiles();

        if (files.size === 0) {
          return;
        }

        fs.mkdirSync(destDir, { recursive: true });
        let copied = 0;
        for (const fileName of files) {
          const srcPath = path.join(IMAGE_CACHE_DIR, fileName);
          if (fs.existsSync(srcPath)) {
            fs.copyFileSync(srcPath, path.join(destDir, fileName));
            copied++;
          }
        }
        logger.info(`Copied ${copied} optimized image variants to dist/_images`);
      },
    },
  };
}
