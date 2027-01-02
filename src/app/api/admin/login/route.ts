import { NextResponse } from 'next/server';
import { adminCookieName, adminIsConfigured, makeAdminSession, passwordMatches } from '@/lib/admin-auth';

export async function POST(request: Request) {
  if (!adminIsConfigured()) return NextResponse.json({ error: 'Admin login is not configured yet.' }, { status: 503 });
  let body: { password?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Enter the admin password.' }, { status: 400 }); }
  if (typeof body.password !== 'string' || !passwordMatches(body.password)) return NextResponse.json({ error: 'That password is not correct.' }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, makeAdminSession(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 60 * 60 * 24 * 7 });
  return response;
}
