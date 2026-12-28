import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
const storefrontStyles = readFileSync('src/app/globals.css', 'utf8');
import { Header, Footer } from '@/components/storefront';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000'),title:{default:'STEEZ AESTHETIQUE | Nigerian Fashion, Retail & Wholesale',template:'%s | STEEZ AESTHETIQUE'},description:'Shop quality Nigerian-made clothing at accessible prices. Discover everyday fashion, new arrivals and wholesale opportunities from STEEZ AESTHETIQUE.',openGraph:{type:'website',siteName:'STEEZ AESTHETIQUE',title:'STEEZ AESTHETIQUE | Nigerian Fashion, Retail & Wholesale',description:'Quality Nigerian-made fashion, with style within reach.'}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><style dangerouslySetInnerHTML={{ __html: storefrontStyles }} /><Header/><main>{children}</main><Footer/></body></html>}
