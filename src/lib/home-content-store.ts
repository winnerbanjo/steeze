import { list, put } from '@vercel/blob';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { defaultHomepageContent, homepageContentSchema, mergeHomepageContent, type HomepageContent } from './home-content';

const localContentPath = path.join(process.cwd(), 'data', 'homepage-content.local.json');
const blobPath = 'steez/homepage-content.json';

async function readBlobContent(): Promise<HomepageContent> {
  const result = await list({ prefix: blobPath, limit: 1 });
  const blob = result.blobs.find((entry) => entry.pathname === blobPath);
  if (!blob) return defaultHomepageContent;
  const response = await fetch(blob.url, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Homepage content could not be read (${response.status}).`);
  return mergeHomepageContent(await response.json());
}

export async function getHomepageContent(): Promise<HomepageContent> {
  if (process.env.VERCEL) {
    try { return await readBlobContent(); }
    catch { return defaultHomepageContent; }
  }
  try {
    const data = await readFile(localContentPath, 'utf8');
    return mergeHomepageContent(JSON.parse(data));
  } catch { return defaultHomepageContent; }
}

export async function saveHomepageContent(value: unknown): Promise<HomepageContent> {
  const parsed = homepageContentSchema.safeParse(value);
  if (!parsed.success) throw new Error('The homepage content has invalid fields.');
  const content = mergeHomepageContent(parsed.data);

  if (process.env.VERCEL) {
    try {
      await put(blobPath, JSON.stringify(content), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 0 });
    } catch {
      throw new Error('Connect a Vercel Blob store to this project before saving homepage edits.');
    }
    return content;
  }
  await mkdir(path.dirname(localContentPath), { recursive: true });
  await writeFile(localContentPath, `${JSON.stringify(content, null, 2)}\n`, 'utf8');
  return content;
}
