import { z } from 'zod';

export const sectionTypes = ['hero', 'categories', 'products', 'editorial', 'wholesale', 'promise'] as const;
export const defaultTheme = { brand: '#801b35', headerBackground: '#ffffff', headerText: '#151515', buttonBackground: '#801b35', buttonText: '#ffffff', heroOverlay: '#151515' };
const themeSchema = z.object({ brand: z.string().regex(/^#[0-9a-fA-F]{6}$/), headerBackground: z.string().regex(/^#[0-9a-fA-F]{6}$/), headerText: z.string().regex(/^#[0-9a-fA-F]{6}$/), buttonBackground: z.string().regex(/^#[0-9a-fA-F]{6}$/), buttonText: z.string().regex(/^#[0-9a-fA-F]{6}$/), heroOverlay: z.string().regex(/^#[0-9a-fA-F]{6}$/) }).default(defaultTheme);

const sectionSchema = z.object({
  id: z.string().min(1).max(60),
  type: z.enum(sectionTypes),
  enabled: z.boolean(),
  content: z.record(z.string(), z.string().max(1000)),
});

export const homepageContentSchema = z.object({
  version: z.literal(1),
  sections: z.array(sectionSchema).min(1).max(12),
  theme: themeSchema,
});

export type HomepageSection = z.infer<typeof sectionSchema>;
export type HomepageContent = z.infer<typeof homepageContentSchema>;

export const defaultHomepageContent: HomepageContent = {
  version: 1,
  theme: defaultTheme,
  sections: [
    { id: 'hero', type: 'hero', enabled: true, content: { image: '/images/steez-fabric-hero.jpeg', eyebrow: 'STEEZ AESTHETIQUE · MADE IN NIGERIA', title: 'Made in Nigeria.', emphasis: 'Styled by you.', description: 'Quality Nigerian-made fashion at prices you’ll love.', buttonLabel: 'Discover the collection', buttonHref: '/shop', caption: 'STEEZ AESTHETIQUE', captionDetail: 'MADE IN NIGERIA' } },
    { id: 'categories', type: 'categories', enabled: true, content: { eyebrow: 'FIND YOUR FEEL', title: 'Shop by category', featureEyebrow: 'THE STEEZ EDIT', featureTitle: 'Style that\nfeels like you.', featureButton: 'Explore the collection', newEyebrow: 'JUST LANDED', newTitle: 'New arrivals', newButton: 'See what’s new', businessEyebrow: 'FOR YOUR BUSINESS', businessTitle: 'Good style\ntravels.', businessButton: 'Discover wholesale' } },
    { id: 'products', type: 'products', enabled: true, content: { eyebrow: 'FRESH FROM THE STUDIO', title: 'New arrivals', description: 'Fresh styles for your wardrobe.', buttonLabel: 'View all' } },
    { id: 'editorial', type: 'editorial', enabled: true, content: { eyebrow: 'THE EVERYDAY EDIT', title: 'Wear your', emphasis: 'own kind of', finalLine: 'confidence.', description: 'Considered styles made for wherever the day takes you.', buttonLabel: 'Find your look', buttonHref: '/shop', mark: 'STEEZ', markDetail: 'AESTHETIQUE' } },
    { id: 'wholesale', type: 'wholesale', enabled: true, content: { eyebrow: 'FOR THE ONES BUILDING SOMETHING', title: 'Good fashion.', emphasis: 'Good business.', description: 'Source quality Nigerian-made clothing for your boutique, retail business or fashion brand.', buttonLabel: 'Explore wholesale', buttonHref: '/wholesale', stamp: 'STEEZ', stampDetail: 'FOR BUSINESS' } },
    { id: 'promise', type: 'promise', enabled: true, content: { eyebrow: 'OUR PROMISE', title: 'Style that feels like you.', emphasis: 'Quality you can count on.', buttonLabel: 'A little about us', buttonHref: '/about' } },
  ],
};

export const sectionLabels: Record<HomepageSection['type'], string> = {
  hero: 'Hero banner',
  categories: 'Shop by category',
  products: 'Product collection',
  editorial: 'Everyday edit',
  wholesale: 'Wholesale feature',
  promise: 'Brand promise',
};

export const sectionFields: Record<HomepageSection['type'], Array<{ key: string; label: string; multiline?: boolean; url?: boolean }>> = {
  hero: [
    { key: 'eyebrow', label: 'Small heading' }, { key: 'title', label: 'Main heading' }, { key: 'emphasis', label: 'Italic heading' },
    { key: 'description', label: 'Description', multiline: true }, { key: 'buttonLabel', label: 'Button text' }, { key: 'buttonHref', label: 'Button link', url: true },
    { key: 'image', label: 'Hero image path or URL', url: true }, { key: 'caption', label: 'Image caption' }, { key: 'captionDetail', label: 'Caption detail' },
  ],
  categories: [
    { key: 'eyebrow', label: 'Small heading' }, { key: 'title', label: 'Section heading' }, { key: 'featureEyebrow', label: 'Main card label' },
    { key: 'featureTitle', label: 'Main card heading', multiline: true }, { key: 'featureButton', label: 'Main card link text' },
    { key: 'newEyebrow', label: 'New arrivals label' }, { key: 'newTitle', label: 'New arrivals heading' }, { key: 'newButton', label: 'New arrivals link text' },
    { key: 'businessEyebrow', label: 'Wholesale card label' }, { key: 'businessTitle', label: 'Wholesale heading', multiline: true }, { key: 'businessButton', label: 'Wholesale link text' },
  ],
  products: [{ key: 'eyebrow', label: 'Small heading' }, { key: 'title', label: 'Section heading' }, { key: 'description', label: 'Description' }, { key: 'buttonLabel', label: 'Link text' }],
  editorial: [
    { key: 'eyebrow', label: 'Small heading' }, { key: 'title', label: 'First heading line' }, { key: 'emphasis', label: 'Italic heading line' },
    { key: 'finalLine', label: 'Last heading line' }, { key: 'description', label: 'Description', multiline: true }, { key: 'buttonLabel', label: 'Button text' },
    { key: 'buttonHref', label: 'Button link', url: true }, { key: 'mark', label: 'Decoration text' }, { key: 'markDetail', label: 'Decoration detail' },
  ],
  wholesale: [
    { key: 'eyebrow', label: 'Small heading' }, { key: 'title', label: 'Main heading' }, { key: 'emphasis', label: 'Italic heading' },
    { key: 'description', label: 'Description', multiline: true }, { key: 'buttonLabel', label: 'Button text' }, { key: 'buttonHref', label: 'Button link', url: true },
    { key: 'stamp', label: 'Stamp text' }, { key: 'stampDetail', label: 'Stamp detail' },
  ],
  promise: [{ key: 'eyebrow', label: 'Small heading' }, { key: 'title', label: 'Main heading' }, { key: 'emphasis', label: 'Italic heading' }, { key: 'buttonLabel', label: 'Button text' }, { key: 'buttonHref', label: 'Button link', url: true }],
};

export function mergeHomepageContent(value: unknown): HomepageContent {
  const parsed = homepageContentSchema.safeParse(value);
  if (!parsed.success) return defaultHomepageContent;
  const known = new Set(sectionTypes);
  const received = parsed.data.sections.filter((section) => known.has(section.type));
  const seen = new Set<string>();
  return { version: 1, sections: received.filter((section) => !seen.has(section.type) && Boolean(seen.add(section.type))), theme: parsed.data.theme };
}
