import { createHmac, timingSafeEqual } from 'node:crypto';

export const adminCookieName = 'steez_home_admin';

export function adminIsConfigured() {
  return Boolean(process.env.HOME_EDITOR_PASSWORD && process.env.HOME_EDITOR_SESSION_SECRET);
}

function signature(expiresAt: string, secret: string) {
  return createHmac('sha256', secret).update(`steez-home-admin:${expiresAt}`).digest('base64url');
}

export function makeAdminSession() {
  const secret = process.env.HOME_EDITOR_SESSION_SECRET;
  if (!secret) throw new Error('HOME_EDITOR_SESSION_SECRET is not configured.');
  const expiresAt = String(Date.now() + 1000 * 60 * 60 * 24 * 7);
  return `${expiresAt}.${signature(expiresAt, secret)}`;
}

export function isAdminSessionValid(value?: string) {
  const secret = process.env.HOME_EDITOR_SESSION_SECRET;
  if (!secret || !value) return false;
  const [expiresAt, received] = value.split('.');
  if (!expiresAt || !received || Number(expiresAt) < Date.now()) return false;
  const expected = signature(expiresAt, secret);
  const left = Buffer.from(received);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function passwordMatches(password: string) {
  const expected = process.env.HOME_EDITOR_PASSWORD;
  if (!expected) return false;
  const left = Buffer.from(password);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}
