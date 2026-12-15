import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * A file under public/ with ?v= and the first 10 hex of its SHA-1, so a changed
 * picture gets a new address. GitHub Pages lets browsers keep a file for ten
 * minutes, and without this a replaced screenshot keeps showing the old one.
 * Anything not found under public/ comes back unchanged.
 */
export function versioned(src: string): string {
  if (!src.startsWith('/') || src.startsWith('//') || src.includes('?')) return src;
  try {
    const bytes = readFileSync(join(process.cwd(), 'public', decodeURIComponent(src)));
    return `${src}?v=${createHash('sha1').update(bytes).digest('hex').slice(0, 10)}`;
  } catch {
    return src;
  }
}
