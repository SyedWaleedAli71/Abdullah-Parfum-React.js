import Link from 'next/link';

export default function NotFound() {
  return <main className="container py-5 text-center"><h1>Page not found</h1><p>The page you are looking for does not exist.</p><Link href="/" className="perfume-btn">Return home</Link></main>;
}
