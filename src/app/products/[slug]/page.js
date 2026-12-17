import AlMarsoos from '../../../components/pages/product-details/AlMarsoos.jsx';
import Aura from '../../../components/pages/product-details/Aura.jsx';
import TuscanLeather from '../../../components/pages/product-details/TuscanLeather.jsx';
import { notFound } from 'next/navigation';

const products = {
  'al-marsoos': { title: 'Al-Marsoos | Abdullah Parfum', Page: AlMarsoos },
  aura: { title: 'Aura | Abdullah Parfum', Page: Aura },
  'tuscan-leather': { title: 'Tuscan Leather | Abdullah Parfum', Page: TuscanLeather },
};

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return products[slug] ? { title: products[slug].title } : {};
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products[slug];
  if (!product) notFound();
  const Page = product.Page;
  return <Page />;
}
