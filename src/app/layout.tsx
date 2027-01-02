import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { storefrontStyles } from './storefront-styles';
import { Header, Footer } from '@/components/storefront';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000'),title:{default:'STEEZ AESTHETIQUE | Nigerian Fashion, Retail & Wholesale',template:'%s | STEEZ AESTHETIQUE'},description:'Shop quality Nigerian-made clothing at accessible prices. Discover everyday fashion, new arrivals and wholesale opportunities from STEEZ AESTHETIQUE.',openGraph:{type:'website',siteName:'STEEZ AESTHETIQUE',title:'STEEZ AESTHETIQUE | Nigerian Fashion, Retail & Wholesale',description:'Quality Nigerian-made fashion, with style within reach.'}};
export default async function RootLayout({children}:{children:React.ReactNode}) {const pathname=(await headers()).get('x-steez-pathname')||'';const admin=pathname.startsWith('/admin');return <html lang="en"><body><style dangerouslySetInnerHTML={{ __html: storefrontStyles }} />{admin?children:<><Header/><main>{children}</main><Footer/></>}</body></html>}
