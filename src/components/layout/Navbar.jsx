'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const products = [
  { href: '/products/al-marsoos', label: 'Al-Marsoos' },
  { href: '/products/aura', label: 'Aura' },
  { href: '/products/tuscan-leather', label: 'Tuscan Leather' },
];

const links = [
  { href: '/', label: 'Home', exact: true },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
];

const transition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] };

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const motionTransition = reduceMotion ? { duration: 0 } : transition;
  const activeCollection = pathname === '/products' || pathname.startsWith('/products/');

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 28);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setCollectionOpen(false);
  };

  const renderProductLinks = () => products.map(({ href, label }) => (
    <Link
      className={`site-nav__collection-link${pathname === href ? ' is-active' : ''}`}
      href={href}
      key={href}
      onClick={closeMenu}
    >{label}</Link>
  ));

  const renderMainLinks = () => links.map(({ href, label, exact }) => {
    const active = exact ? pathname === href : pathname === href;
    return <Link
      className={`site-nav__link${active ? ' is-active' : ''}`}
      href={href}
      key={href}
      aria-current={active ? 'page' : undefined}
      onClick={closeMenu}
    >{label}</Link>;
  });

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-is-open' : ''}`}>
      <div className="site-header__bar">
        <div className="site-header__inner">
          <Link className="site-nav__brand" href="/" aria-label="Abdullah Parfum home">
            <Image src="/img/bkLogo.png" alt="Abdullah Parfum" width={87} height={56} priority />
            <span className="site-nav__wordmark">Abdullah <span>Parfum</span></span>
          </Link>

          <nav className="site-nav__desktop" aria-label="Main navigation">
            {renderMainLinks().slice(0, 2)}
            <div className="site-nav__collection">
              <button
                className={`site-nav__link site-nav__collection-trigger${activeCollection ? ' is-active' : ''}`}
                type="button"
                aria-expanded={collectionOpen}
                aria-haspopup="true"
                onClick={() => setCollectionOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setCollectionOpen(false);
                }}
              >
                Collection <ChevronDown size={14} aria-hidden="true" />
              </button>
              <AnimatePresence>
                {collectionOpen && <motion.div className="site-nav__collection-menu" initial={{ opacity: 0, y: reduceMotion ? 0 : 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : 5 }} transition={motionTransition}>
                  <Link className={`site-nav__collection-link${pathname === '/products' ? ' is-active' : ''}`} href="/products" onClick={closeMenu}>All fragrances</Link>
                  {renderProductLinks()}
                </motion.div>}
              </AnimatePresence>
            </div>
            {renderMainLinks().slice(2)}
          </nav>

          <div className="site-nav__actions">
            <Link className="site-nav__cta" href="/products" onClick={closeMenu}>
              <span>Explore Collection</span><ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
            <button className="site-nav__menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
              <span className={menuOpen ? 'is-open' : ''} />
              <span className={menuOpen ? 'is-open' : ''} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && <>
          <motion.button className="site-nav__backdrop" type="button" aria-label="Close navigation menu" onClick={closeMenu} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={motionTransition} />
          <motion.nav id="mobile-navigation" className="site-nav__mobile" aria-label="Mobile navigation" initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }} transition={motionTransition}>
            {renderMainLinks().slice(0, 2)}
            <div className="site-nav__mobile-collection">
              <button className={`site-nav__mobile-link${activeCollection ? ' is-active' : ''}`} type="button" aria-expanded={collectionOpen} onClick={() => setCollectionOpen((open) => !open)}>Collection <ChevronDown size={16} aria-hidden="true" /></button>
              <AnimatePresence>
                {collectionOpen && <motion.div className="site-nav__mobile-submenu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={motionTransition}>{renderProductLinks()}<Link className="site-nav__collection-link" href="/products" onClick={closeMenu}>All fragrances</Link></motion.div>}
              </AnimatePresence>
            </div>
            {renderMainLinks().slice(2)}
            <Link className="site-nav__cta site-nav__cta-mobile" href="/products" onClick={closeMenu}><span>Explore Collection</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
          </motion.nav>
        </>}
      </AnimatePresence>
    </header>
  );
}
