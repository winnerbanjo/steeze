import type { Category, NileEnvelope, Page, Product, Store } from './types';
const base = process.env.NEXT_PUBLIC_NILE_API_URL || 'https://api.nile.ng/storefront/v1';
const key = process.env.NEXT_PUBLIC_NILE_API_KEY;
const storeHost = process.env.NEXT_PUBLIC_NILE_STORE_HOST || 'steezaesthetique.nile.ng';
const legacyBase = 'https://api.nile.ng';
export const nileConfigured = Boolean(key);
export const canReadNileCatalog = true;
export class NileError extends Error { constructor(message: string, readonly status?: number) { super(message); this.name = 'NileError'; } }
export async function nile<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!key) throw new NileError('Nile API key is not configured.');
  const response = await fetch(`${base}${path}`, { ...init, headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'x-api-key': key, ...init.headers }, cache: init.cache ?? 'no-store' });
  let body: NileEnvelope<T> & { error?: { message?: string; code?: string; requestId?: string } };
  try { body = await response.json() as typeof body; } catch { throw new NileError('Nile returned an unreadable response.', response.status); }
  if (!response.ok || !body.success) { const detail = body.error?.message || body.message || 'Nile request failed.'; const code = body.error?.code ? `${body.error.code}: ` : ''; throw new NileError(`${code}${detail}${body.error?.requestId ? ` (${body.error.requestId})` : ''}`, response.status); }
  return body.responseObject;
}
async function publicStorefront<T>(path: string, params?: URLSearchParams): Promise<T> {
  const response = await fetch(`${legacyBase}${path}${params?.size ? `?${params}` : ''}`, { headers: { Accept: 'application/json', 'X-Store-ID': storeHost, 'X-Store-Host': storeHost, 'X-Target-Host': storeHost }, cache: 'no-store' });
  if (!response.ok) throw new NileError(`Public Nile catalogue request failed (${response.status}).`, response.status);
  const body = await response.json() as NileEnvelope<T>;
  if (!body.success) throw new NileError(body.message || 'Public Nile catalogue request failed.', response.status);
  return body.responseObject;
}
function list<T>(r: Page<T> | T[]): T[] { if (Array.isArray(r)) return r; return r.data ?? r.products ?? r.categories ?? r.items ?? []; }
export async function getStore() { return key ? nile<Store>('/store', {next:{revalidate:120}}) : undefined; }
export async function getStatus() { if (!key) throw new NileError('Nile API key is not configured.'); const response = await fetch(`${base}/status`, { headers: { 'x-api-key': key }, cache: 'no-store' }); if (!response.ok) throw new NileError('Could not read Nile store status.', response.status); return await response.json() as {state:'active'|'paused'|'unavailable';reason?:string;message?:string;store?:Store}; }
export async function getProducts(params: Record<string,string|number|boolean> = {}) {
 const q = new URLSearchParams(Object.entries(params).map(([k,v])=>[k,String(v)]));
 if(key) return list(await nile<Page<Product>|Product[]>(`/products${q.size?`?${q}`:''}`, {next:{revalidate:60}}));
 const data=await publicStorefront<{products?:Product[];meta?:Page<Product>['meta']}>('/storefront/products',q);
 return data.products||[];
}
export async function getProduct(uuid: string) { return key ? nile<Product>(`/products/${encodeURIComponent(uuid)}`, {next:{revalidate:60}}) : publicStorefront<Product>(`/storefront/products/product/${encodeURIComponent(uuid)}`); }
export async function getCategories() {
 if(key) return list(await nile<Page<Category>|Category[]>('/categories', {next:{revalidate:120}}));
 const data=await publicStorefront<Category[]>('/storefront/categories');
 return data.map(category=>({...category,imageUrl:category.imageUrl||category.customImageUrl||category.products?.[0]?.imageUrl}));
}
export function productName(p: Product) { return p.name || p.title || 'Untitled style'; }
export function productPrice(p: Product) { const available=(p.productVariants||p.variants||[]).find(v=>v.inStock!==false); return p.discountedPrice ?? p.salePrice ?? (available?.discountedPrice??available?.price) ?? p.price; }
export function productImage(p: Product) { const i = p.images?.[0]; return typeof i === 'string' ? i : i?.url || i?.imageUrl || i?.src || p.imageUrl || p.imageUrls?.[0] || p.image || ''; }
export { formatPrice } from '@/config/storefront';
