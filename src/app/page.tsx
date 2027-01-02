import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MoveRight } from 'lucide-react';
import { getCategories, getProducts, canReadNileCatalog } from '@/lib/nile/client';
import { ProductGrid, PreviewNotice } from '@/components/storefront';
import { getHomepageContent } from '@/lib/home-content-store';
import type { HomepageSection } from '@/lib/home-content';

export const dynamic = 'force-dynamic';

function safeHref(href: string | undefined, fallback: string) {
  return href?.startsWith('/') ? href : fallback;
}

function safeImage(src: string | undefined) {
  if (src?.startsWith('/')) return src;
  try {
    const url = new URL(src || '');
    return url.protocol === 'https:' && url.hostname.endsWith('.public.blob.vercel-storage.com') ? url.toString() : '/images/steez-fabric-hero.jpeg';
  } catch { return '/images/steez-fabric-hero.jpeg'; }
}

function HomeSection({ section, products, categories }: { section: HomepageSection; products: import('@/lib/nile/types').Product[]; categories: import('@/lib/nile/types').Category[] }) {
  const c = section.content;
  if (!section.enabled) return null;
  if (section.type === 'hero') return <>
    <section className="hero">
      <Image src={safeImage(c.image)} alt="Colorful fabrics on shelves at STEEZ AESTHETIQUE" fill priority sizes="100vw" className="hero-photo" />
      <div className="hero-shade" /><div className="hero-copy"><span className="eyebrow">{c.eyebrow}</span>
        <h1>{c.title}<br /><em>{c.emphasis}</em></h1><p>{c.description}</p>
        <Link className="button button-light" href={safeHref(c.buttonHref, '/shop')}>{c.buttonLabel} <ArrowRight size={17} /></Link>
      </div><div className="hero-caption">{c.caption}<span>{c.captionDetail}</span></div>
    </section>
    <div className="message-strip"><span>STYLE WITHIN REACH</span><i>✳</i><span>RETAIL & WHOLESALE</span><i>✳</i><span>QUALITY NIGERIAN-MADE</span><i>✳</i><span>STYLE WITHIN REACH</span></div>
  </>;
  if (section.type === 'categories') {
    const visible = categories.filter((category) => category.name).slice(0, 4);
    return <section className="section category-section"><div className="section-heading"><div><span className="eyebrow">{c.eyebrow}</span><h2>{c.title}</h2></div><Link className="text-link" href="/shop">View all <ArrowRight size={16} /></Link></div>
      {visible.length > 0 ? <div className="category-grid category-grid-text">{visible.map((category, index) => <Link key={category.id} className={`category-name-card category-name-card-${index + 1}`} href={`/shop/${category.slug || category.id}`}><span className="eyebrow">STEEZ COLLECTION</span><strong>{category.name}</strong><span className="category-card-link">Explore category <ArrowRight size={15} /></span></Link>)}</div> : <div className="editorial-categories"><Link href="/shop" className="editorial-category category-large"><span className="eyebrow">{c.featureEyebrow}</span><strong>{c.featureTitle?.split('\n').map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</strong><b>{c.featureButton} <ArrowRight size={16} /></b></Link><div><Link href="/new-arrivals" className="editorial-category category-new"><span className="eyebrow">{c.newEyebrow}</span><strong>{c.newTitle}</strong><b>{c.newButton} <ArrowRight size={16} /></b></Link><Link href="/wholesale" className="category-text-card"><span>{c.businessEyebrow}</span><h3>{c.businessTitle?.split('\n').map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</h3><b>{c.businessButton} <ArrowRight size={16} /></b></Link></div></div>}
    </section>;
  }
  if (section.type === 'products') return products.length ? <section className="section product-section"><div className="section-heading"><div><span className="eyebrow">{c.eyebrow}</span><h2>{c.title}</h2><p>{c.description}</p></div><Link className="text-link" href="/new-arrivals">{c.buttonLabel} <ArrowRight size={16} /></Link></div><ProductGrid products={products} /></section> : null;
  if (section.type === 'editorial') return <section className="editorial-banner"><div className="editorial-banner-copy"><span className="eyebrow">{c.eyebrow}</span><h2>{c.title}<br /><em>{c.emphasis}</em><br />{c.finalLine}</h2><p>{c.description}</p><Link className="text-link" href={safeHref(c.buttonHref, '/shop')}>{c.buttonLabel} <MoveRight size={18} /></Link></div><div className="editorial-banner-mark" aria-hidden="true"><span>{c.mark}</span><i>✳</i><small>{c.markDetail}</small></div></section>;
  if (section.type === 'wholesale') return <section className="wholesale-band"><div><span className="eyebrow">{c.eyebrow}</span><h2>{c.title}<br /><em>{c.emphasis}</em></h2><p>{c.description}</p><Link className="button button-light" href={safeHref(c.buttonHref, '/wholesale')}>{c.buttonLabel} <ArrowRight size={17} /></Link></div><div className="wholesale-stamp">{c.stamp}<br /><small>{c.stampDetail}</small></div></section>;
  return <section className="closing-note"><span className="eyebrow">{c.eyebrow}</span><h2>{c.title}<br /><em>{c.emphasis}</em></h2><Link className="text-link" href={safeHref(c.buttonHref, '/about')}>{c.buttonLabel} <ArrowRight size={16} /></Link></section>;
}

export default async function Home() {
  const content = await getHomepageContent();
  let products: import('@/lib/nile/types').Product[] = [];
  let categories: import('@/lib/nile/types').Category[] = [];
  if (canReadNileCatalog) {
    const results = await Promise.allSettled([getProducts({ page: 1, limit: 8, sortBy: 'newest', sortOrder: 'desc' }), getCategories()]);
    if (results[0].status === 'fulfilled') products = results[0].value;
    if (results[1].status === 'fulfilled') categories = results[1].value;
  }
  return <>{!canReadNileCatalog && <PreviewNotice />}{content.sections.map((section) => <HomeSection key={section.id} section={section} products={products} categories={categories} />)}</>;
}
