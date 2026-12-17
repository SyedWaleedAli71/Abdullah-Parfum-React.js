import 'bootstrap/dist/css/bootstrap.min.css';
import 'lenis/dist/lenis.css';
import 'swiper/css';
import '../assets/styles/original.css';
import './globals.css';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import BootstrapScripts from '../components/shared/BootstrapScripts.jsx';
import SmoothScroll from '../components/animations/SmoothScroll.jsx';
import ScrollAnimationRuntime from '../components/animations/ScrollAnimationRuntime.jsx';
import { MotionConfig } from 'motion/react';

export const metadata = {
  title: 'Abdullah Parfum | Timeless Fragrances',
  description: 'Luxury artisanal perfumes inspired by tradition and modern elegance.',
  icons: { icon: '/img/bkLogo.png' },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body id="top"><MotionConfig reducedMotion="user"><Navbar /><ScrollAnimationRuntime /><SmoothScroll />{children}<Footer /><BootstrapScripts /></MotionConfig></body></html>;
}
