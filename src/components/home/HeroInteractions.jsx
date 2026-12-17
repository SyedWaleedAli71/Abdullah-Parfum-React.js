'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';

// Replace this placeholder URL with the brand's official TikTok profile when available.
export const TIKTOK_URL = 'https://www.tiktok.com/';

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/abdullahparfum.01/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/abdullah.shakeel.1042', icon: 'facebook' },
  { label: 'TikTok', href: TIKTOK_URL, icon: 'tiktok' },
];

function SocialIcon({ type }) {
  if (type === 'instagram') {
    return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.8" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>;
  }

  if (type === 'facebook') {
    return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M13.35 21v-8.22h2.77l.42-3.21h-3.19V7.52c0-.93.26-1.56 1.6-1.56h1.71V3.09c-.3-.04-1.35-.13-2.57-.13-2.55 0-4.3 1.56-4.3 4.43v2.18H6.9v3.21h2.89V21h3.56Z" />
    </svg>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12.53.02h3.92c.09 1.53.63 3.05 1.74 4.1 1.1 1.06 2.66 1.55 4.17 1.72v4.02c-1.41-.05-2.84-.34-4.1-.95a9.7 9.7 0 0 1-1.57-.91c-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.93-3.6 3.19-5.94 3.23-1.44.08-2.89-.31-4.12-1.05-2.04-1.22-3.44-3.45-3.65-5.82-.03-.5-.04-1.01-.02-1.51.18-1.9 1.12-3.72 2.59-4.94 1.67-1.43 4.01-2.11 6.18-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.64.42-1.13 1.08-1.29 1.83-.14.61-.1 1.27.18 1.85.46 1.08 1.56 1.82 2.74 1.85.79.04 1.6-.18 2.2-.7.7-.58 1.11-1.48 1.14-2.39.02-4.14-.02-8.28.02-12.42.01-1.23.1-2.46.26-3.69Z" />
  </svg>;
}

export function HeroActions({ primaryLabel }) {
  const reduceMotion = useReducedMotion();
  const hover = reduceMotion ? {} : { y: -3 };
  const tap = reduceMotion ? {} : { scale: 0.98 };

  return <div className="hero-actions" data-hero-text>
    <motion.div className="hero-action-wrap" whileHover={hover} whileTap={tap} transition={{ duration: 0.2 }}>
      <Link href="/products" className="hero-cta hero-cta-primary">{primaryLabel}</Link>
    </motion.div>
    <motion.div className="hero-action-wrap" whileHover={hover} whileTap={tap} transition={{ duration: 0.2 }}>
      <Link href="/about" className="hero-cta hero-cta-secondary">Discover Our Story</Link>
    </motion.div>
  </div>;
}

export function HeroSocialLinks() {
  const reduceMotion = useReducedMotion();

  return <aside className="hero-socials" aria-label="Follow Abdullah Parfum">
    {socialLinks.map(({ label, href, icon }) => <motion.a
      className="hero-socials__link"
      href={href}
      key={label}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Follow Abdullah Parfum on ${label}`}
      whileHover={reduceMotion ? {} : { x: -4, scale: 1.06 }}
      whileTap={reduceMotion ? {} : { scale: 0.96 }}
      transition={{ duration: 0.2 }}
    ><SocialIcon type={icon} /></motion.a>)}
  </aside>;
}
