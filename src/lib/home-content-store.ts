import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { defaultHomepageContent, homepageContentSchema, mergeHomepageContent, type HomepageContent } from './home-content';

const localContentPath = path.join(process.cwd(), 'data', 'homepage-content.local.json');
const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, '');
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function supabaseConfigured() {
  return Boolean(supabaseUrl && supabaseKey);
}

async function requestSupabase(url: string, init: RequestInit = {}) {
  if (!supabaseUrl || !supabaseKey) throw new Error('Supabase editor storage is not configured.');
  const response = await fetch(`${supabaseUrl}${url}`, {
    ...init,
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      ...init.headers,
    },
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Homepage storage returned ${response.status}.`);
  return response;
}

export async function getHomepageContent(): Promise<HomepageContent> {
  if (supabaseConfigured()) {
    const response = await requestSupabase('/rest/v1/steez_site_content?key=eq.homepage&select=content');
    const rows = await response.json() as Array<{ content: unknown }>;
    return rows[0] ? mergeHomepageContent(rows[0].content) : defaultHomepageContent;
  }

  if (process.env.VERCEL) return defaultHomepageContent;
  try {
    const data = await readFile(localContentPath, 'utf8');
    return mergeHomepageContent(JSON.parse(data));
  } catch {
    return defaultHomepageContent;
  }
}

export async function saveHomepageContent(value: unknown): Promise<HomepageContent> {
  const parsed = homepageContentSchema.safeParse(value);
  if (!parsed.success) throw new Error('The homepage content has invalid fields.');
  const content = mergeHomepageContent(parsed.data);

  if (supabaseConfigured()) {
    await requestSupabase('/rest/v1/steez_site_content?on_conflict=key', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ key: 'homepage', content, updated_at: new Date().toISOString() }),
    });
    return content;
  }

  if (process.env.VERCEL) throw new Error('Connect Supabase before saving homepage edits on Vercel.');
  await mkdir(path.dirname(localContentPath), { recursive: true });
  await writeFile(localContentPath, `${JSON.stringify(content, null, 2)}\n`, 'utf8');
  return content;
}
