import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MoveRight } from 'lucide-react';
import { getCategories, getProducts, canReadNileCatalog } from '@/lib/nile/client';
import { ProductGrid, PreviewNotice } from '@/components/storefront';

const heroImage = '/images/steez-fabric-hero.jpeg';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let products: import('@/lib/nile/types').Product[] = [];
  let categories: import('@/lib/nile/types').Category[] = [];

  if (canReadNileCatalog) {
    const results = await Promise.allSettled([
      getProducts({ page: 1, limit: 8, sortBy: 'newest', sortOrder: 'desc' }),
      getCategories(),
    ]);
    if (results[0].status === 'fulfilled') products = results[0].value;
    if (results[1].status === 'fulfilled') categories = results[1].value;
  }

  const visibleCategories = categories.filter((category) => category.name).slice(0, 4);

  return (
    <>
      {!canReadNileCatalog && <PreviewNotice />}
      <section className="hero">
        <Image src={heroImage} alt="Colorful fabrics on shelves at STEEZ AESTHETIQUE" fill priority sizes="100vw" className="hero-photo" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <span className="eyebrow">STEEZ AESTHETIQUE · MADE IN NIGERIA</span>
          <h1>Made in Nigeria.<br /><em>Styled by you.</em></h1>
          <p>Quality Nigerian-made fashion at prices you’ll love.</p>
          <Link className="button button-light" href="/shop">Discover the collection <ArrowRight size={17} /></Link>
        </div>
        <div className="hero-caption">STEEZ AESTHETIQUE <span>MADE IN NIGERIA</span></div>
      </section>

      <div className="message-strip"><span>STYLE WITHIN REACH</span><i>✳</i><span>RETAIL & WHOLESALE</span><i>✳</i><span>QUALITY NIGERIAN-MADE</span><i>✳</i><span>STYLE WITHIN REACH</span></div>

      <section className="section category-section">
        <div className="section-heading">
          <div><span className="eyebrow">FIND YOUR FEEL</span><h2>Shop by category</h2></div>
          <Link className="text-link" href="/shop">View all <ArrowRight size={16} /></Link>
        </div>
        {visibleCategories.length > 0 ? (
          <div className="category-grid category-grid-text">
            {visibleCategories.map((category, index) => (
              <Link key={category.id} className={`category-name-card category-name-card-${index + 1}`} href={`/shop/${category.slug || category.id}`}>
                <span className="eyebrow">STEEZ COLLECTION</span>
                <strong>{category.name}</strong>
                <span className="category-card-link">Explore category <ArrowRight size={15} /></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="editorial-categories">
            <Link href="/shop" className="editorial-category category-large">
              <span className="eyebrow">THE STEEZ EDIT</span>
              <strong>Style that<br />feels like you.</strong>
              <b>Explore the collection <ArrowRight size={16} /></b>
            </Link>
            <div>
              <Link href="/new-arrivals" className="editorial-category category-new">
                <span className="eyebrow">JUST LANDED</span>
                <strong>New arrivals</strong>
                <b>See what’s new <ArrowRight size={16} /></b>
              </Link>
              <Link href="/wholesale" className="category-text-card">
                <span>FOR YOUR BUSINESS</span><h3>Good style<br />travels.</h3><b>Discover wholesale <ArrowRight size={16} /></b>
              </Link>
            </div>
          </div>
        )}
      </section>

      {products.length > 0 && (
        <section className="section product-section">
          <div className="section-heading">
            <div><span className="eyebrow">FRESH FROM THE STUDIO</span><h2>New arrivals</h2><p>Fresh styles for your wardrobe.</p></div>
            <Link className="text-link" href="/new-arrivals">View all <ArrowRight size={16} /></Link>
          </div>
          <ProductGrid products={products} />
        </section>
      )}

      <section className="editorial-banner">
        <div className="editorial-banner-copy">
          <span className="eyebrow">THE EVERYDAY EDIT</span>
          <h2>Wear your<br /><em>own kind of</em><br />confidence.</h2>
          <p>Considered styles made for wherever the day takes you.</p>
          <Link className="text-link" href="/shop">Find your look <MoveRight size={18} /></Link>
        </div>
        <div className="editorial-banner-mark" aria-hidden="true"><span>STEEZ</span><i>✳</i><small>AESTHETIQUE</small></div>
      </section>

      <section className="wholesale-band">
        <div><span className="eyebrow">FOR THE ONES BUILDING SOMETHING</span><h2>Good fashion.<br /><em>Good business.</em></h2><p>Source quality Nigerian-made clothing for your boutique, retail business or fashion brand.</p><Link className="button button-light" href="/wholesale">Explore wholesale <ArrowRight size={17} /></Link></div>
        <div className="wholesale-stamp">STEEZ<br /><small>FOR BUSINESS</small></div>
      </section>

      <section className="closing-note"><span className="eyebrow">OUR PROMISE</span><h2>Style that feels like you.<br /><em>Quality you can count on.</em></h2><Link className="text-link" href="/about">A little about us <ArrowRight size={16} /></Link></section>
    </>
  );
}
