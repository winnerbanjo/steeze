'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, Eye, EyeOff, Save, ShieldCheck, LogOut } from 'lucide-react';
import { sectionFields, sectionLabels, type HomepageContent } from '@/lib/home-content';

export default function AdminEditor({ signedIn: initialSignedIn }: { signedIn: boolean }) {
  const [signedIn, setSignedIn] = useState(initialSignedIn);
  const [password, setPassword] = useState('');
  const [content, setContent] = useState<HomepageContent | null>(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!signedIn) return;
    fetch('/api/admin/homepage').then(async (r) => { if (!r.ok) throw new Error('Session expired. Sign in again.'); return r.json(); }).then(setContent).catch((e: Error) => setMessage(e.message));
  }, [signedIn]);

  async function signIn(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not sign in.');
      setSignedIn(true); setPassword('');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not sign in.'); }
    finally { setBusy(false); }
  }

  async function save() {
    if (!content) return; setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/admin/homepage', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(content) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not save.');
      setContent(result); setMessage('Changes saved. The storefront is updated.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not save.'); }
    finally { setBusy(false); }
  }

  async function uploadHero(file?: File) {
    if (!file || !content) return;
    setBusy(true); setMessage('Uploading hero image…');
    try {
      const form = new FormData(); form.set('file', file);
      const response = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Upload failed.');
      const index = content.sections.findIndex((section) => section.type === 'hero');
      update(index, 'image', result.url); setMessage('Image uploaded. Save changes to publish it.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Upload failed.'); }
    finally { setBusy(false); }
  }

  async function signOut() {
    await fetch('/api/admin/logout', { method: 'POST' }); setSignedIn(false); setContent(null); setMessage('');
  }

  function update(sectionIndex: number, key: string, value: string | boolean) {
    if (!content) return;
    const sections = content.sections.map((section, index) => index === sectionIndex ? (key === 'enabled' ? { ...section, enabled: Boolean(value) } : { ...section, content: { ...section.content, [key]: String(value) } }) : section);
    setContent({ ...content, sections });
  }

  function move(index: number, direction: -1 | 1) {
    if (!content) return;
    const target = index + direction; if (target < 0 || target >= content.sections.length) return;
    const sections = [...content.sections]; [sections[index], sections[target]] = [sections[target], sections[index]]; setContent({ ...content, sections });
  }

  if (!signedIn) return <section className="admin-card admin-login"><ShieldCheck size={25} /><span className="eyebrow">STEEZ AESTHETIQUE</span><h1>Welcome back.</h1><p>Sign in to update the homepage.</p><form onSubmit={signIn}><label htmlFor="admin-password">Admin password</label><input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /><button className="button button-dark" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form>{message && <p className="admin-message" role="status">{message}</p>}</section>;

  const hero = content?.sections.find((section) => section.type === 'hero');
  return <><section className="admin-intro"><div><span className="eyebrow">HOMEPAGE CONTENT</span><h1>Make it yours.</h1><p>Edit copy, images, colours, and section order. The preview updates as you work.</p></div><button className="admin-logout" onClick={signOut}><LogOut size={16} /> Sign out</button></section>
    {!content ? <section className="admin-card">{message || 'Loading your homepage…'}</section> : <><div className="admin-actions"><span className="admin-message" role="status">{message || 'Changes are saved when you press Save changes.'}</span><button className="button button-dark" onClick={save} disabled={busy}><Save size={16} />{busy ? 'Saving…' : 'Save changes'}</button></div>
      <div className="admin-workspace"><div><article className="admin-section admin-theme"><header><div><span className="admin-order">SITE STYLE</span><h2>Colours</h2></div></header><div className="admin-colors">{([['brand','Brand colour'],['headerBackground','Header background'],['headerText','Header text'],['buttonBackground','Button background'],['buttonText','Button text'],['heroOverlay','Hero overlay']] as const).map(([key,label])=><label key={key}>{label}<input type="color" value={content.theme[key]} onChange={(e)=>setContent({...content,theme:{...content.theme,[key]:e.target.value}})} /></label>)}</div></article>
      <div className="admin-sections">{content.sections.map((section, index) => <article className={`admin-section ${section.enabled ? '' : 'is-hidden'}`} key={section.id}><header><div><span className="admin-order">SECTION {String(index + 1).padStart(2, '0')}</span><h2>{sectionLabels[section.type]}</h2></div><div className="admin-controls"><button type="button" title="Move up" aria-label={`Move ${sectionLabels[section.type]} up`} disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp size={16} /></button><button type="button" title="Move down" aria-label={`Move ${sectionLabels[section.type]} down`} disabled={index === content.sections.length - 1} onClick={() => move(index, 1)}><ArrowDown size={16} /></button><button type="button" title={section.enabled ? 'Hide section' : 'Show section'} onClick={() => update(index, 'enabled', !section.enabled)}>{section.enabled ? <Eye size={16} /> : <EyeOff size={16} />}{section.enabled ? 'Visible' : 'Hidden'}</button></div></header>
        <div className="admin-fields">{sectionFields[section.type].map((field) => <label className={field.multiline ? 'wide' : ''} key={field.key}>{field.label}{section.type === 'hero' && field.key === 'image' ? <><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e)=>uploadHero(e.target.files?.[0])} /><small>JPG, PNG, or WebP. Up to 10 MB.</small></> : field.multiline ? <textarea rows={3} value={section.content[field.key] || ''} onChange={(e) => update(index, field.key, e.target.value)} /> : <input type="text" value={section.content[field.key] || ''} onChange={(e) => update(index, field.key, e.target.value)} />}</label>)}</div>
      </article>)}</div><div className="admin-bottom"><Link className="text-link" href="/">Open the storefront ↗</Link><button className="button button-dark" onClick={save} disabled={busy}><Save size={16} />{busy ? 'Saving…' : 'Save changes'}</button></div></div><aside className="admin-preview"><span className="admin-order">LIVE PREVIEW</span><div className="preview-site"><header style={{background:content.theme.headerBackground,color:content.theme.headerText}}>STEEZ AESTHETIQUE <span>SHOP　 ABOUT　 BAG</span></header><div className="preview-hero" style={{backgroundImage:`linear-gradient(90deg,${content.theme.heroOverlay}aa,transparent),url("${hero?.content.image || '/images/steez-fabric-hero.jpeg'}")`}}><small>{hero?.content.eyebrow}</small><strong>{hero?.content.title}<br/><i>{hero?.content.emphasis}</i></strong><p>{hero?.content.description}</p><b style={{background:content.theme.buttonBackground,color:content.theme.buttonText}}>{hero?.content.buttonLabel}　→</b></div><div className="preview-lower"><small>FIND YOUR FEEL</small><strong>Shop by category</strong><div><i/><i/><i/></div></div></div><p>Preview updates while you edit. Save changes to publish.</p></aside></div></>}
  </>;
}
