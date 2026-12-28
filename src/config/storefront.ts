export const brand = { name: 'STEEZ AESTHETIQUE', short: 'STEEZ', whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2349050843905', currency: 'NGN' };
export const nav = [{label:'Shop all',href:'/shop'},{label:'New arrivals',href:'/new-arrivals'},{label:'Best sellers',href:'/best-sellers'},{label:'Wholesale',href:'/wholesale'}];
export function whatsappLink(message: string) { return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`; }
export function formatPrice(amount?: number | null, currency='NGN') { return typeof amount === 'number' ? new Intl.NumberFormat('en-NG',{style:'currency',currency,maximumFractionDigits:0}).format(amount) : 'View price'; }
