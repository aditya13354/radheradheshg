import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ProductsGrid } from '@/components/sections/ProductsGrid';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = {
  title: 'Products & Collections | Handmade Clay Karwa, Pots & Handicrafts',
  description:
    'Explore handcrafted clay Karwas by Radhe Radhe Self Help Group, Saharanpur — traditional, premium hand-painted, Swastik, designer latkan and mirror-work Karwas for Karwa Chauth, plus wax-filled clay diyas for Diwali. Retail, wholesale, bulk & OEM available. Buy Karwa for Karwa Chauth.',
  keywords: ['Buy Clay Karwa', 'Handmade Karwa Chauth Karwa', 'Designer Latkan Karwa', 'Swastik Karwa', 'Premium Painted Karwa', 'Mirror Work Karwa', 'Wax Filled Diya', 'Clay Wax Diya Wholesale', 'Wholesale Clay Karwa', 'Handcrafted Karwa India'],
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'Products & Collections | Radhe Radhe Self Help Group',
    description: 'Premium handcrafted clay Karwas, decorative pots and festive handicrafts. Made by rural women artisans of Saharanpur. Wholesale & retail.',
    url: '/products',
    type: 'website',
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="The collection · 21 designs"
        title={<>Karwas for the <span className="italic text-maroon">2027 season.</span></>}
        subtitle="Each design is shaped and painted by hand, so no two pieces are exactly alike. Tap any photo to see more angles."
      />
      <ProductsGrid />
      <CtaBand compact />
    </>
  );
}
