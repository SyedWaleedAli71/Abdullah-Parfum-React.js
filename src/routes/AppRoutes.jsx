import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import About from '../pages/About.jsx'
import Products from '../pages/Products.jsx'
import Contact from '../pages/Contact.jsx'
import AlMarsoos from '../pages/product-details/AlMarsoos.jsx'
import Aura from '../pages/product-details/Aura.jsx'
import TuscanLeather from '../pages/product-details/TuscanLeather.jsx'

function NotFound() {
  return <main className="container py-5 text-center"><h1>Page not found</h1><p>The page you are looking for does not exist.</p></main>
}

export default function AppRoutes() {
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/products" element={<Products />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/products/al-marsoos" element={<AlMarsoos />} />
    <Route path="/products/aura" element={<Aura />} />
    <Route path="/products/tuscan-leather" element={<TuscanLeather />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
}
