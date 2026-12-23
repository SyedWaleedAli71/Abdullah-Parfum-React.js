import Image from 'next/image';
import Link from 'next/link';
import { Music2 } from 'lucide-react';

const groups = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Our Story', href: '/about' },
      { label: 'Shop All', href: '/products' },
      { label: 'New Arrivals', href: '/products' },
      { label: 'Best Sellers', href: '/products' },
    ],
  },
  {
    title: 'Collections',
    links: [
      { label: "Men's Perfumes", href: '/products' },
      { label: "Women's Perfumes", href: '/products' },
      { label: 'Unisex Perfumes', href: '/products' },
      { label: 'Luxury Collection', href: '/products' },
      { label: 'Gift Sets', href: '/products' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQs', href: '/#faqAccordion' },
    ],
    upcoming: ['Shipping Information', 'Return Policy', 'Privacy Policy'],
  },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/abdullahparfum.01/', Icon: InstagramIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/abdullah.shakeel.1042', Icon: FacebookIcon },
];

function InstagramIcon({ size = 17, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" /><circle cx="12" cy="12" r="4.1" /><circle cx="17.8" cy="6.4" r="1" fill="currentColor" stroke="none" /></svg>;
}

function FacebookIcon({ size = 17, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.35 21v-8.22h2.77l.42-3.21h-3.19V7.52c0-.93.26-1.56 1.6-1.56h1.71V3.09c-.3-.04-1.35-.13-2.57-.13-2.55 0-4.3 1.56-4.3 4.43v2.18H6.9v3.21h2.89V21h3.56Z" /></svg>;
}

const footerLinkClass = 'block w-fit text-sm leading-6 text-white/60 transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-[#e5c987] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5b56f] motion-reduce:transition-none';

export default function Footer() {
  return <footer className="relative isolate overflow-hidden bg-[#050708] px-4 py-10 text-white sm:px-6 sm:py-14 lg:px-8" data-reveal>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[-15%] bottom-[-190px] z-[-1] h-[480px] bg-[radial-gradient(ellipse_at_bottom,rgba(22,108,190,.55)_0%,rgba(11,61,104,.34)_38%,rgba(5,7,8,0)_74%)]" />
    <div className="mx-auto max-w-[1520px] rounded-[28px] border border-white/[0.14] bg-[linear-gradient(180deg,rgba(25,25,25,.96)_0%,rgba(25,26,28,.94)_58%,rgba(14,36,56,.88)_100%)] px-6 pb-6 pt-8 shadow-[0_24px_90px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.04)] backdrop-blur-2xl sm:rounded-[34px] sm:px-9 sm:pb-7 sm:pt-10 lg:px-10 lg:pt-12">
      <div className="grid grid-cols-2 gap-x-7 gap-y-10 sm:grid-cols-3 sm:gap-x-9 lg:grid-cols-[minmax(0,1.45fr)_repeat(4,minmax(0,1fr))] lg:gap-x-8 xl:gap-x-12">
        <section className="col-span-full sm:col-span-3 lg:col-span-1" aria-label="Abdullah Parfum">
          <Link href="/" className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5b56f]" aria-label="Abdullah Parfum home">
            <Image src="/img/bkLogo.png" alt="" width={87} height={56} className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
            <span className="font-serif text-lg font-semibold tracking-wide text-white">Abdullah <span className="block font-sans text-[9px] font-medium uppercase tracking-[0.34em] text-[#d5b56f]">Parfum</span></span>
          </Link>
          <p className="mb-5 mt-5 max-w-[290px] text-sm leading-6 text-white/60">
            Discover thoughtfully crafted fragrances where timeless character meets modern elegance.
          </p>
          <div className="flex items-center gap-2.5" aria-label="Social media">
            {socialLinks.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Abdullah Parfum on ${label}`} className="group grid size-10 place-items-center rounded-full border border-white/[0.14] bg-white/[0.045] text-white/70 transition-[transform,border-color,background-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#d5b56f]/60 hover:bg-[#d5b56f]/10 hover:text-[#e5c987] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5b56f] motion-reduce:transition-none"><Icon size={17} strokeWidth={1.8} className="transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none" aria-hidden="true" /></a>)}
          </div>
        </section>

        {groups.map(({ title, links, upcoming }) => <section key={title}>
          <h2 className="mb-4 text-sm font-semibold tracking-wide text-white sm:mb-5">{title}</h2>
          <ul className="space-y-2.5">
            {links.map(({ label, href }) => <li key={label}><Link className={footerLinkClass} href={href}>{label}</Link></li>)}
            {upcoming?.map((label) => <li className="text-sm leading-6 text-white/45" key={label}>{label}<span className="ml-1.5 text-[9px] uppercase tracking-[0.08em] text-white/30">Soon</span></li>)}
          </ul>
        </section>)}

        <section>
          <h2 className="mb-4 text-sm font-semibold tracking-wide text-white sm:mb-5">Follow Us</h2>
          <ul className="space-y-2.5">
            {socialLinks.map(({ label, href }) => <li key={label}><a className={footerLinkClass} href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}
            <li className="flex items-center gap-2 text-sm leading-6 text-white/45"><Music2 size={14} aria-hidden="true" /> TikTok <span className="text-[9px] uppercase tracking-[0.08em] text-white/30">Soon</span></li>
          </ul>
        </section>
      </div>

      <div className="mt-10 border-t border-white/[0.12] pt-5 sm:mt-12 sm:pt-6">
        <div className="flex flex-col gap-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="m-0 text-xs leading-5 text-white/55 sm:text-sm">Copyright © 2026 Abdullah Parfum. All rights reserved.</p>
          <div className="flex items-center justify-center gap-2.5 sm:justify-end" aria-label="Accepted payment methods">
            <span className="mr-1 text-[10px] uppercase tracking-[0.12em] text-white/40">We accept</span>
            <span className="grid h-8 min-w-12 place-items-center rounded-md bg-white px-2 shadow-sm"><Image src="/img/visa (1).png" alt="Visa" width={48} height={20} className="h-5 w-auto object-contain" /></span>
            <span className="grid h-8 min-w-12 place-items-center rounded-md bg-white px-2 shadow-sm"><Image src="/img/visa (2).png" alt="Mastercard" width={48} height={20} className="h-5 w-auto object-contain" /></span>
          </div>
        </div>
      </div>
    </div>
  </footer>;
}
