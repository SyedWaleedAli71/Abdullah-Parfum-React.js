import ProductGallery from '../products/ProductGallery.jsx';

export default function ProductDetail({ name, images }) {
  const enquiry = `https://wa.me/923001234567?text=${encodeURIComponent(`Hello, I'm interested in ${name}.`)}`;

  return <main className="pt-12 sm:pt-[4.5rem]">
    <header className="mx-auto mb-8 mt-8 max-w-4xl px-5 text-center sm:mb-12 sm:mt-10" data-reveal>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7444]">Abdullah Parfum</p>
      <h1 className="mb-6 font-serif text-4xl font-bold sm:text-5xl">{name}</h1>
      <p className="mb-8 font-sans text-lg font-medium sm:text-2xl">Luxury Perfumes Inspired by Arabian Depth &amp; Western Modernity</p>
    </header>
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-4 sm:px-8 sm:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <ProductGallery name={name} images={images} />
        </div>
        <div data-reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7444]">The fragrance collection</p>
          <h2 className="mb-4 font-serif text-[clamp(2rem,4vw,3.5rem)]">{name}</h2>
          <p className="mb-7 mt-5 text-[1.35rem] font-semibold text-[#9a7444]">Rs 2,899</p>
          <a className="inline-flex rounded-full bg-gradient-to-br from-[#caa75e] to-[#f5e6c4] px-[30px] py-[14px] text-base font-semibold tracking-wide text-[#111] shadow-[0_8px_20px_rgba(0,0,0,.2)] transition-[transform,box-shadow,color,background] duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-[#111] hover:to-[#333] hover:text-[#caa75e] hover:shadow-[0_12px_25px_rgba(0,0,0,.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b87333]" href={enquiry} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
        </div>
      </div>
    </section>
  </main>;
}
