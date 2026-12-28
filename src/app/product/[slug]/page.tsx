import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MessageCircle, Ruler } from 'lucide-react';
import { getProduct, canReadNileCatalog, productImage, productName, formatPrice, productPrice } from '@/lib/nile/client';
import { AddToBag } from '@/components/shop-tools';
import { brand, whatsappLink } from '@/config/storefront';
export const dynamic = 'force-dynamic';
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!canReadNileCatalog) return <div className="page-wrap"><div className="empty-catalog"><span className="eyebrow">PRODUCT PREVIEW</span><h2>Connect the Nile catalogue to browse this style.</h2><Link className="text-link" href="/shop">Return to shop</Link></div></div>;
  let p; try { p = await getProduct(slug); } catch { notFound(); }
  const image = productImage(p), description = p.description?.replace(/<[^>]*>/g, ' ').trim();
  return <div className="product-detail"><div className="detail-photo">{image ? <Image src={image} alt={productName(p)} fill sizes="(max-width: 760px) 100vw, 55vw" priority/> : <div className="image-empty">STEEZ<br/>AESTHETIQUE</div>}</div><div className="detail-copy"><span className="eyebrow">STEEZ AESTHETIQUE</span><h1>{productName(p)}</h1><strong className="detail-price">{formatPrice(productPrice(p), p.currency || brand.currency)}</strong>{description && <p>{description}</p>}<AddToBag product={p}/><Link className="size-help" href="/size-guide"><Ruler size={17}/> Size guide</Link><a className="size-help" href={whatsappLink(`Hello STEEZ AESTHETIQUE, I am interested in this outfit.\n\nProduct: ${productName(p)}\n\n${process.env.NEXT_PUBLIC_SITE_URL || 'https://steezaesthetique.nile.ng'}/product/${p.slug || p.uuid}`)}><MessageCircle size={17}/> Ask us on WhatsApp</a><p className="detail-note">Availability and final order details are confirmed through the Nile storefront.</p></div></div>;
}
