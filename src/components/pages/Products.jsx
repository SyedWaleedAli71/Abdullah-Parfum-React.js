import Image from 'next/image';
import Link from 'next/link';

const products = [
  { href: '/products/al-marsoos', image: '/img/Al-marsoosbox.jpeg', name: 'Al-Marsoos', price: 'Rs 2,999' },
  { href: '/products/tuscan-leather', image: '/img/Tuscan-Leatherbox.jpeg', name: 'Tuscan Leather', price: 'Rs 2,899' },
  { href: '/products/aura', image: '/img/Aurabox.jpeg', name: 'Aura', price: 'Rs 2,799' },
];

export default function Products() {
  return <main className="pb-20 pt-28 sm:pt-32">
    <header className="mx-auto mb-12 max-w-4xl px-5 text-center sm:mb-16" data-text-reveal>
      <h1 className="mb-5 font-serif text-4xl font-bold text-[#1a1a1a] sm:text-5xl">Parfum Collection</h1>
      <p className="mx-auto mb-0 max-w-2xl text-base font-medium text-[#555] sm:text-xl">Luxury Perfumes Inspired by Arabian Depth &amp; Western Modernity</p>
    </header>
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3" data-reveal-stagger aria-label="Fragrance collection">
      {products.map((product) => <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1a1a1a]/[0.08] bg-[#f9f9f9] p-5 text-center shadow-sm transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl sm:p-7" data-reveal-item key={product.href}>
        <Link className="relative mb-5 block aspect-[4/3] overflow-hidden rounded-lg bg-[#f6f3ed]" href={product.href} aria-label={`View ${product.name}`}>
          <Image className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.06] motion-reduce:transition-none" src={product.image} alt={`${product.name} perfume box`} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 30vw" />
        </Link>
        <h2 className="mb-2 font-serif text-xl font-semibold text-[#242019]">{product.name}</h2>
        <p className="mb-5 text-base font-semibold text-[#9a7444]">{product.price}</p>
        <Link className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-br from-[#caa75e] to-[#f5e6c4] px-6 py-3 text-sm font-semibold tracking-wide text-[#111] shadow-[0_8px_20px_rgba(0,0,0,.12)] transition-[transform,box-shadow,color,background] duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-[#111] hover:to-[#333] hover:text-[#caa75e] hover:shadow-[0_12px_25px_rgba(0,0,0,.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b87333]" href={product.href}>View fragrance</Link>
      </article>)}
    </section>
  </main>;
}
