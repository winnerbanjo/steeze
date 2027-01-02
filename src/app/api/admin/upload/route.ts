import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { randomUUID } from 'node:crypto';
import { adminCookieName, isAdminSessionValid } from '@/lib/admin-auth';

export async function POST(request: Request) {
  if (!isAdminSessionValid((await cookies()).get(adminCookieName)?.value)) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  const form = await request.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'Choose an image to upload.' }, { status: 400 });
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return NextResponse.json({ error: 'Upload a JPG, PNG, or WebP image.' }, { status: 400 });
  if (file.size > 10 * 1024 * 1024) return NextResponse.json({ error: 'Images must be 10 MB or smaller.' }, { status: 400 });
  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const blob = await put(`steez/homepage-images/${randomUUID()}.${ext}`, file, { access: 'public', addRandomSuffix: false, contentType: file.type });
  return NextResponse.json({ url: blob.url });
}
