import { cookies } from 'next/headers';
import Link from 'next/link';
import { adminCookieName, adminIsConfigured, isAdminSessionValid } from '@/lib/admin-auth';
import AdminEditor from './admin-editor';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const configured = adminIsConfigured();
  const signedIn = configured && isAdminSessionValid((await cookies()).get(adminCookieName)?.value);
  return <main className="admin-shell"><header className="admin-top"><Link href="/" className="admin-brand">STEEZ <span>HOME EDITOR</span></Link><Link href="/" className="text-link">View storefront ↗</Link></header>
    {!configured ? <section className="admin-card"><span className="eyebrow">ONE-TIME SETUP</span><h1>Connect your editor.</h1><p>Add <code>HOME_EDITOR_PASSWORD</code> and <code>HOME_EDITOR_SESSION_SECRET</code> to the project environment. For saving on Vercel, also connect Supabase with <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code>, then run <code>supabase/homepage-content.sql</code>.</p><p>See the README for setup details. Keep the service-role key private.</p></section> : <AdminEditor signedIn={signedIn} />}
  </main>;
}
