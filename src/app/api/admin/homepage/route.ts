import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { adminCookieName, isAdminSessionValid } from '@/lib/admin-auth';
import { getHomepageContent, saveHomepageContent } from '@/lib/home-content-store';

async function authorized() {
  return isAdminSessionValid((await cookies()).get(adminCookieName)?.value);
}

export async function GET() {
  if (!(await authorized())) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  return NextResponse.json(await getHomepageContent());
}

export async function PUT(request: Request) {
  if (!(await authorized())) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  try {
    const content = await saveHomepageContent(await request.json());
    return NextResponse.json(content);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Could not save your changes.' }, { status: 400 });
  }
}
