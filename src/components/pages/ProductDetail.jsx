import ProductGallery from '../products/ProductGallery.jsx';

export default function ProductDetail({ name, images }) {
  const enquiry = `https://wa.me/923001234567?text=${encodeURIComponent(`Hello, I'm interested in ${name}.`)}`;

  return <main className="product-detail-page">
    <header className="ParfumCollection product-detail-heading" data-reveal>
      <p className="eyebrow">Abdullah Parfum</p>
      <h1>{name}</h1>
      <p>Luxury Perfumes Inspired by Arabian Depth &amp; Western Modernity</p>
    </header>
    <section className="container product-detail-section">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <ProductGallery name={name} images={images} />
        </div>
        <div className="col-lg-5 product-detail-copy" data-reveal>
          <p className="eyebrow">The fragrance collection</p>
          <h2>{name}</h2>
          <p className="product-detail-price">Rs 2,899</p>
          <a className="perfume-btn" href={enquiry} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
        </div>
      </div>
    </section>
  </main>;
}
