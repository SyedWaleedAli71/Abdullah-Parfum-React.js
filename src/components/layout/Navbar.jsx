'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const products = [
  { href: '/products/al-marsoos', label: 'Al-Marsoos' },
  { href: '/products/aura', label: 'Aura' },
  { href: '/products/tuscan-leather', label: 'Tuscan Leather' },
];
const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];
const transition = { duration: 0.38, ease: [0.22, 1, 0.36, 1] };
const navLink = 'relative inline-flex min-h-10 items-center gap-1.5 rounded-full px-[clamp(10px,1.2vw,20px)] text-[12px] font-medium tracking-[0.045em] transition-[color,background-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b87333] sm:text-[13px]';
const mobileLink = 'flex min-h-[52px] w-full items-center justify-between border-b border-[#30281f]/[0.08] text-[12px] tracking-[0.12em] text-[#302a22] transition-colors hover:text-[#a77536]';
const iconButton = 'grid size-9 place-items-center rounded-full text-[#302a22] transition-[color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-black/[0.045] hover:text-[#a77536] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b87333] motion-reduce:transition-none';

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [heroVisible, setHeroVisible] = useState(pathname === '/');
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const compact = pathname !== '/' || !heroVisible;
  const motionTransition = reduceMotion ? { duration: 0 } : transition;
  const activeCollection = pathname === '/products' || pathname.startsWith('/products/');
  const results = products.filter(({ label }) => label.toLowerCase().includes(searchTerm.trim().toLowerCase()));

  useEffect(() => {
    const hero = document.getElementById('heroCarousel');
    if (!hero) {
      setHeroVisible(false);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting);
    }, { rootMargin: '-84px 0px 0px 0px', threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    if (menuOpen) document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setCollectionOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen, searchOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setCollectionOpen(false);
    setSearchOpen(false);
  };
  const renderProductLinks = () => products.map(({ href, label }) => (
    <Link className={`flex min-h-[42px] items-center justify-between px-3 text-xs tracking-[0.025em] text-[#383128] transition-colors hover:bg-[#b87333]/[0.08] hover:text-[#a77536] ${pathname === href ? 'bg-[#b87333]/[0.08] text-[#a77536]' : ''}`} href={href} key={href} onClick={closeMenu}>{label}</Link>
  ));
  const renderMainLinks = (mobile = false) => links.map(({ href, label }) => {
    const active = pathname === href;
    const activeClass = 'bg-[#29251f] !text-white hover:!text-white shadow-[0_3px_9px_rgba(34,29,22,.13)]';
    const inactiveClass = 'text-[#302a22] hover:text-[#a77536]';
    return <Link className={mobile ? `${mobileLink} rounded-full px-4 ${active ? activeClass : inactiveClass}` : `${navLink} ${active ? activeClass : inactiveClass}`} href={href} key={href} aria-current={active ? 'page' : undefined} onClick={closeMenu}>{label}</Link>;
  });

  return <header className="pointer-events-none fixed inset-x-0 top-0 z-[1200] px-3 pt-3 font-sans text-[#211d18] sm:px-5 sm:pt-4">
    <motion.div
      className={`pointer-events-auto relative mx-auto grid items-center border transition-[width,border-radius,background-color,border-color,box-shadow,backdrop-filter,padding] duration-[420ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${compact ? 'w-[min(calc(100vw-24px),980px)] grid-cols-[auto_1fr_auto] rounded-full border-[#30281f]/[0.12] bg-[#faf8f4]/[0.92] px-2 shadow-[0_12px_40px_rgba(22,20,17,.13)] backdrop-blur-2xl sm:w-[min(calc(100vw-40px),980px)] sm:px-3' : 'w-[min(calc(100vw-24px),1380px)] grid-cols-[1fr_auto_1fr] rounded-2xl border-white/40 bg-[#faf8f4]/[0.76] px-3 shadow-[0_8px_30px_rgba(22,20,17,.08)] backdrop-blur-xl sm:w-[min(calc(100vw-40px),1380px)] sm:px-5 lg:px-7'}`}
      animate={{ height: compact ? 64 : 80, y: compact ? 0 : 0, borderRadius: compact ? 999 : 20, opacity: 1 }}
      initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
      transition={motionTransition}
      layout="position"
    >
      <Link className="group inline-flex min-w-0 w-fit items-center gap-2 text-[#211d18] transition-colors hover:text-[#a77536] sm:gap-2.5" href="/" aria-label="Abdullah Parfum home">
        <Image className={`w-auto object-contain transition-[height] duration-[380ms] motion-reduce:transition-none ${compact ? 'h-[35px] sm:h-[38px]' : 'h-10 sm:h-[46px]'}`} src="/img/bkLogo.png" alt="Abdullah Parfum" width={87} height={56} priority />
      </Link>

      <nav className={`hidden items-center justify-self-center rounded-full transition-[gap,padding,background-color,border-color] duration-[380ms] motion-reduce:transition-none lg:flex ${compact ? 'gap-0 border border-[#463820]/[0.10] bg-white/45 p-1' : 'gap-0.5 border border-transparent bg-transparent p-1'}`} aria-label="Main navigation">
        {renderMainLinks().slice(0, 2)}
        <div className="relative">
          <button className={`${navLink} ${activeCollection ? 'bg-[#29251f] !text-white hover:!text-white shadow-[0_3px_9px_rgba(34,29,22,.13)]' : collectionOpen ? 'text-[#a77536]' : 'text-[#302a22] hover:text-[#a77536]'}`} type="button" aria-expanded={collectionOpen} aria-haspopup="true" onClick={() => setCollectionOpen((open) => !open)} onKeyDown={(event) => { if (event.key === 'Escape') setCollectionOpen(false); }}>Collection <ChevronDown className={`transition-transform duration-200 ${collectionOpen ? 'rotate-180' : ''}`} size={14} aria-hidden="true" /></button>
          <AnimatePresence>
            {collectionOpen && <motion.div className="absolute left-1/2 top-[calc(100%+8px)] grid min-w-[208px] -translate-x-1/2 gap-0.5 rounded-xl border border-[#30281f]/10 bg-[#fbfaf7] p-[10px] shadow-[0_16px_36px_rgba(22,20,17,.12)]" initial={{ opacity: 0, y: reduceMotion ? 0 : 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : 5 }} transition={motionTransition}>
              <Link className="flex min-h-[42px] items-center px-3 text-xs text-[#383128] transition-colors hover:bg-[#b87333]/[0.08] hover:text-[#a77536]" href="/products" onClick={closeMenu}>All fragrances</Link>
              {renderProductLinks()}
            </motion.div>}
          </AnimatePresence>
        </div>
        {renderMainLinks().slice(2)}
      </nav>

      <div className="flex items-center justify-self-end gap-0.5 sm:gap-1">
        <div className="relative">
          <button className={iconButton} type="button" aria-label={searchOpen ? 'Close fragrance search' : 'Search fragrances'} aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}><Search size={17} strokeWidth={1.7} aria-hidden="true" /></button>
          <AnimatePresence>
            {searchOpen && <motion.div className="absolute right-0 top-[calc(100%+12px)] z-20 w-[min(320px,calc(100vw-28px))] rounded-2xl border border-[#30281f]/10 bg-[#fbfaf7] p-4 shadow-[0_18px_45px_rgba(22,20,17,.16)]" initial={{ opacity: 0, y: reduceMotion ? 0 : -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : -5 }} transition={motionTransition}>
              <label className="mb-2 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#756a5a]" htmlFor="nav-fragrance-search">Find your fragrance</label>
              <div className="flex items-center border-b border-[#30281f]/20 focus-within:border-[#b87333]"><input id="nav-fragrance-search" className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#211d18] outline-none placeholder:text-[#8a8174]" type="search" placeholder="Search the collection" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /><button className="grid size-8 place-items-center text-[#746a5c] hover:text-[#a77536]" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={15} aria-hidden="true" /></button></div>
              <div className="mt-2 grid max-h-40 gap-0.5 overflow-y-auto">
                {(searchTerm ? results : products).map(({ href, label }) => <Link className="rounded-md px-2 py-2 text-sm text-[#383128] transition-colors hover:bg-[#b87333]/[0.08] hover:text-[#a77536]" href={href} key={href} onClick={closeMenu}>{label}</Link>)}
                {searchTerm && results.length === 0 && <p className="m-0 px-2 py-2 text-sm text-[#756a5a]">No fragrances found.</p>}
              </div>
            </motion.div>}
          </AnimatePresence>
        </div>
        <button className={`${iconButton} hidden sm:grid`} type="button" aria-label="Account access coming soon" title="Account access coming soon" disabled><UserRound size={17} strokeWidth={1.7} aria-hidden="true" /></button>
        <Link className={iconButton} href="/products" aria-label="Shop fragrances"><ShoppingBag size={17} strokeWidth={1.7} aria-hidden="true" /></Link>
        <Link className="group ml-1 hidden min-h-10 items-center justify-center gap-2 rounded-full border border-[#caa75e] bg-gradient-to-r from-[#caa75e] to-[#f5e6c4] px-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#211d18] shadow-[0_6px_16px_rgba(34,29,22,.1)] transition-[border-color,background-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#e5c987] hover:from-[#d5b56f] hover:to-[#f0dca8] hover:text-[#211d18] sm:ml-2 sm:inline-flex sm:px-5" href="/products" onClick={closeMenu}><span>Explore</span><ArrowUpRight className="text-[#211d18] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={15} aria-hidden="true" /></Link>
        <button className={`${iconButton} ml-0.5 lg:hidden`} type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}><span className="relative block size-4"><span className={`absolute left-0 top-[5px] h-px w-4 bg-current transition-transform duration-200 ${menuOpen ? 'translate-y-[3px] rotate-45' : ''}`} /><span className={`absolute left-0 top-[11px] h-px w-4 bg-current transition-transform duration-200 ${menuOpen ? '-translate-y-[3px] -rotate-45' : ''}`} /></span></button>
      </div>
    </motion.div>

    <AnimatePresence>
      {menuOpen && <>
        <motion.button className="pointer-events-auto fixed inset-0 z-10 bg-[#161411]/[0.34] lg:hidden" type="button" aria-label="Close navigation menu" onClick={closeMenu} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={motionTransition} />
        <motion.nav id="mobile-navigation" className="pointer-events-auto relative z-20 mx-auto mt-2 grid w-[min(calc(100vw-24px),520px)] gap-0 overflow-hidden rounded-2xl border border-[#30281f]/[0.09] bg-[#fbfaf7] px-5 pb-5 pt-2 shadow-[0_20px_40px_rgba(22,20,17,.16)] lg:hidden" aria-label="Mobile navigation" initial={{ opacity: 0, y: reduceMotion ? 0 : -8, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, y: reduceMotion ? 0 : -8, height: 0 }} transition={motionTransition}>
          {renderMainLinks(true).slice(0, 2)}
          <div>
            <button className={`${mobileLink} rounded-full px-4 ${activeCollection ? 'bg-[#29251f] !text-white hover:!text-white shadow-[0_3px_9px_rgba(34,29,22,.13)]' : collectionOpen ? 'text-[#a77536]' : 'text-[#302a22]'}`} type="button" aria-expanded={collectionOpen} onClick={() => setCollectionOpen((open) => !open)}>Collection <ChevronDown className={`transition-transform duration-200 ${collectionOpen ? 'rotate-180' : ''}`} size={16} aria-hidden="true" /></button>
            <AnimatePresence>
              {collectionOpen && <motion.div className="grid overflow-hidden pb-2 pl-[14px] pt-1" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={motionTransition}>{renderProductLinks()}<Link className="flex min-h-[42px] items-center px-3 text-xs text-[#383128]" href="/products" onClick={closeMenu}>All fragrances</Link></motion.div>}
            </AnimatePresence>
          </div>
          {renderMainLinks(true).slice(2)}
          <button className={`${mobileLink} sm:hidden`} type="button" aria-label="Account access coming soon" title="Account access coming soon" disabled>Account <UserRound size={16} aria-hidden="true" /></button>
          <Link className="mt-4 inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full bg-[#242019] px-5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#fbf8f1]" href="/products" onClick={closeMenu}>Explore collection <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </motion.nav>
      </>}
    </AnimatePresence>
  </header>;
}
