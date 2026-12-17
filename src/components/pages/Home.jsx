import Link from 'next/link'

import Image from 'next/image'
import { HeroActions, HeroSocialLinks } from '../home/HeroInteractions.jsx'

export default function Home() {
 return <>

  {/* Navigation */}
  

  {/* Hero Carousel */}
  <header id="heroCarousel" className="carousel slide" aria-label="Featured fragrances">
    <div className="carousel-indicators">
      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true"
        aria-label="Slide 1"></button>
      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>
    <div className="carousel-inner">
      <div className="carousel-item active">
        <Image src="/img/Final Banner Design copy 3 1.png" fill priority sizes="100vw" className="hero-image" alt="A gentleman holding Abdullah Parfum Tuscan Leather fragrance" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="carousel-caption">
          <p className="hero-eyebrow" data-hero-text>The art of fine fragrance</p>
          <h1 data-hero-text>Timeless Fragrances,<br /><span>Crafted with Soul</span></h1>
          <p className="hero-description" data-hero-text>Luxury artisanal perfumes inspired by tradition and modern elegance.</p>
          <HeroActions primaryLabel="View Collection" />
        </div>
      </div>
      <div className="carousel-item">
        <Image src="/img/Final Banner Design copy 2.png" fill sizes="100vw" className="hero-image" alt="A gentleman presenting Al-Marsoos by Abdullah Parfum" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="carousel-caption">
          <p className="hero-eyebrow" data-hero-text>The art of fine fragrance</p>
          <h1 data-hero-text>Elegance in<br /><span>Every Drop</span></h1>
          <p className="hero-description" data-hero-text>Long-lasting, rich, and unforgettable scents.</p>
          <HeroActions primaryLabel="Explore Now" />
        </div>
      </div>
      <div className="carousel-item">
        <Image src="/img/Final Banner Design copy.png" fill sizes="100vw" className="hero-image" alt="A gentleman holding Aura by Abdullah Parfum" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="carousel-caption">
          <p className="hero-eyebrow" data-hero-text>The art of fine fragrance</p>
          <h1 data-hero-text>Refinement Meets<br /><span>Identity</span></h1>
          <p className="hero-description" data-hero-text>Discover your signature scent today.</p>
          <HeroActions primaryLabel="Shop Now" />
        </div>
      </div>
    </div>
    <HeroSocialLinks />
    <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Previous</span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
      <span className="carousel-control-next-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Next</span>
    </button>
  </header>

  {/* Main Content */}
  <main>
    {/* Popular Product Section (New) */}
    <section className="popular-product-section py-5" data-reveal>
      <div className="container py-5">
        <div className="row">
          {/* Section Title Side */}
          <div className="col-lg-3 mb-4 mb-lg-0">
            <div className="section-title">
              <h2>Our Popular <br /> <span>product</span></h2>
              <p>Discover our best-selling fragrances loved by all.</p>
            </div>
          </div>

          {/* Products Grid Side */}
          <div className="col-lg-9">
            <div className="row g-4" data-reveal-stagger>
              {/* Product 1: Aura */}
              <div className="col-md-4 col-sm-6" data-reveal-item>
                <div className="pop-product-card h-100">
                  <span className="badge-bestseller">Best Sellas</span>
                  <div className="pop-product-img-wrapper">
                    <img src="/img/Aurabox.jpeg" alt="Aura Perfume" />
                    <Link href="/products/aura" className="btn-cart-icon" >
                      <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                        <path
                          d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                      </svg>
                    </Link>
                  </div>
                  <div className="pop-product-info">
                    <h3 className="pop-product-title">Aura</h3>
                    <div className="pop-product-reviews">
                      <span>Reviews</span>
                      <div className="stars">â˜…â˜…â˜…â˜…â˜†</div>
                    </div>
                    <div className="pop-product-price">Rs: 2,700</div>
                  </div>
                </div>
              </div>

              {/* Product 2: Al-Marsoos */}
              <div className="col-md-4 col-sm-6" data-reveal-item>
                <div className="pop-product-card h-100">
                  <span className="badge-bestseller">Best Sellas</span>
                  <div className="pop-product-img-wrapper">
                    <img src="/img/Al-marsoosbox.jpeg" alt="Al-Marsoos Perfume" />
                    <Link href="/products/al-marsoos" className="btn-cart-icon" >
                      <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                        <path
                          d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                      </svg>
                    </Link>
                  </div>
                  <div className="pop-product-info">
                    <h3 className="pop-product-title">AL-MARSOOS</h3>
                    <div className="pop-product-reviews">
                      <span>Reviews</span>
                      <div className="stars">â˜…â˜…â˜…â˜…â˜…</div>
                    </div>
                    <div className="pop-product-price">Rs: 2,999</div>
                  </div>
                </div>
              </div>

              {/* Product 3: Tuscan Leather */}
              <div className="col-md-4 col-sm-6" data-reveal-item>
                <div className="pop-product-card h-100">
                  <span className="badge-bestseller">Best Sellas</span>
                  <div className="pop-product-img-wrapper">
                    <img src="/img/Tuscan-Leatherbox.jpeg" alt="Tuscan Leather Perfume" />
                    <Link href="/products/tuscan-leather" className="btn-cart-icon" >
                      <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                        <path
                          d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                      </svg>
                    </Link>
                  </div>
                  <div className="pop-product-info">
                    <h3 className="pop-product-title">TUSCAN LEATHER 2.0</h3>
                    <div className="pop-product-reviews">
                      <span>Reviews</span>
                      <div className="stars">â˜…â˜…â˜…â˜…â˜†</div>
                    </div>
                    <div className="pop-product-price">Rs: 2,700</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* About Us Redesign Section */}
    {/* Following the layout: Image Left | Text Right */}
    <section className="about-redesign-section py-5" data-reveal>
      <div className="container py-5">
        <div className="row align-items-center g-5">
          {/* Left Side: Image */}
          <div className="col-lg-6">
            <div className="about-image-container text-center">
              {/* Using a placeholder box image from the img folder */}
              <img src="/img/Rectangle 100.png" className="img-fluid" alt="Perfume Box Presentation" data-parallax />
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="col-lg-6">
            <div className="about-content">
              {/* Top small heading */}
              <h4>About Us</h4>

              {/* Main Heading with highlighted part */}
              <h2 className="mb-4">Using The Organic & Natural <br /> <span>That Makes You Comfortable</span></h2>

              {/* Paragraph text */}
              <p className="text-muted mb-4 lead" style={{fontSize: "1rem", lineHeight: "1.6"}}>
                LOrem ipsum dolor sit amet consectetur adipiscing elit. totam optio, quia similique accusamus suscipit
                molestiae reiciendis distinctio quis harum, assumenda temporibus neque reprehenderit nihil magnam
                voluptatum id est quaerat consectetur.
              </p>

              {/* Features List */}
              <ul className="about-features-list">
                <li>Organic Ingredients</li>
                <li>Online Shopping</li>
                <li>Perfume</li>
              </ul>

              {/* Button */}
              <Link href="/about" className="perfume-btn" >About Us</Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Why Choose Us Section (New) */}
    <section className="why-choose-us-section py-5" data-reveal>
      <div className="container py-5">
        {/* Section Title */}
        <div className="row mb-5">
          <div className="col-lg-6">
            <div className="section-title">
              <h2>Why <span>Choose Us</span></h2>
              <p>Luxury fragrances, crafted to leave a lasting impression</p>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Left Side: Image Grid */}
          <div className="col-lg-5 mb-5 mb-lg-0">
            <div className="wcu-images-grid">
              <div className="wcu-img-wrapper wcu-img-large">
                <img src="/img/Aura1.jpeg" alt="Aura Perfume Detail" data-parallax />
              </div>
              <div className="wcu-img-wrapper wcu-img-small-top">
                <img src="/img/Tuscan-Leather1.jpeg" alt="Tuscan Leather Detail" data-parallax />
              </div>
              <div className="wcu-img-wrapper wcu-img-small-bottom">
                <img src="/img/Al-Marsoos1.jpeg" alt="Al Marsoos Detail" data-parallax />
              </div>
            </div>
          </div>

          {/* Right Side: Features List */}
          <div className="col-lg-6 offset-lg-1">
            <div className="row" data-reveal-stagger>
              {/* Feature 1 */}
              <div className="col-md-6 wcu-feature-item" data-reveal-item>
                <div className="wcu-number-step">1</div>
                <h4 className="wcu-feature-title">Artistic Craftsmanship</h4>
                <p className="wcu-feature-desc">Every fragrance is thoughtfully crafted with precision, blending tradition
                  and modern artistry for a truly refined scent experience.</p>
              </div>

              {/* Feature 2 */}
              <div className="col-md-6 wcu-feature-item" data-reveal-item>
                <div className="wcu-number-step highlight">2</div>
                <h4 className="wcu-feature-title">Premium Ingredients</h4>
                <p className="wcu-feature-desc">We use high-quality, carefully sourced oils and ingredients to ensure rich
                  aroma, purity, and long-lasting performance.</p>
              </div>

              {/* Feature 3 */}
              <div className="col-md-6 wcu-feature-item" data-reveal-item>
                <div className="wcu-number-step">3</div>
                <h4 className="wcu-feature-title">Long-Lasting Elegance</h4>
                <p className="wcu-feature-desc">Our perfumes are designed to stay with you all day, delivering confidence,
                  depth, and sophistication in every note.</p>
              </div>

              {/* Feature 4 */}
              <div className="col-md-6 wcu-feature-item" data-reveal-item>
                <div className="wcu-number-step">4</div>
                <h4 className="wcu-feature-title">Exclusive Fragrance Collection</h4>
                <p className="wcu-feature-desc">From bold oud blends to soft, elegant aromas â€” each scent is unique, rare,
                  and created to stand out.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Customer Favorites */}
    <section className="bg-light py-5" data-reveal>
      <div className="container text-center">
        <h2 className="mb-4">Customer Favorites</h2>
        <p className="text-muted mb-5">Loved by many, curated for you.</p>
        <div className="row justify-content-center g-4">
          <div className="col-md-5">
            <img src="/img/cover6.png" className="img-fluid rounded shadow" alt="Customer Favorite 1" />
          </div>
          <div className="col-md-5">
            <img src="/img/cover5.png" className="img-fluid rounded shadow" alt="Customer Favorite 2" />
          </div>
        </div>
      </div>
    </section>

    {/* About Section */}
    <section className="about-section text-black py-5" data-reveal>
      <div className="container text-center">
        <h2 className="display-6 mb-4">The Art of Timeless Fragrance</h2>
        <p className="lead mb-5 mx-auto" style={{maxWidth: "800px"}}>
          At Abdullah Parfum, we craft more than just fragrances â€” we create experiences.
          Our artisan perfume house is built on passion, precision, and authenticity.
          We specialize in creating and refining exclusive clones of world-renowned perfumes,
          bringing you luxurious scents that rival the originals in depth and quality.
        </p>
        <Link href="/about" className="btn btn-outline-light btn-lg" >Find Your Signature Scent</Link>
      </div>
    </section>

    {/* Cover Image */}
    {/* <div className="container-fluid p-0">
        <div className="ratio ratio-21x9">
           <img src="/img/bgcover.jpeg" className="img-fluid w-100 object-fit-cover" alt="Background Cover" />
        </div>
      </div> */}
  </main>
  {/* Stats Section */}
  <section className="stats-section py-5" data-reveal>
    <div className="container px-5 py-5 mx-auto">
      <div className="text-center w-100 mb-5">
        <h1 className="display-5 fw-bold mb-3 text-white">Elegance, confidence, and mystery in every spray.</h1>
        <p className="lead mx-auto text-white" style={{maxWidth: "700px"}}>Whatever cardigan tote bag tumblr hexagon brooklyn
          asymmetrical gentrify, subway tile poke farm-to-table. Franzen you probably have not heard of them man bun deep
          jianbing selfies heirloom prism food truck ugh squid celiac humblebrag.</p>
      </div>
      <div className="row text-center g-4" data-reveal-stagger>
        <div className="col-md-3 col-sm-6 w-full" data-reveal-item>
          <div className="stat-card p-4 rounded h-100">
            <svg fill="none" className="stat-icon mb-3" viewBox="0 0 24 24">
              <path d="M8 17l4 4 4-4m-4-5v9"></path>
              <path d="M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.29"></path>
            </svg>
            <h2 className="display-6 fw-bold text-white">2.7K</h2>
            <p className="text-secondary-light">Downloads</p>
          </div>
        </div>
        <div className="col-md-3 col-sm-6 w-full" data-reveal-item>
          <div className="stat-card p-4 rounded h-100">
            <svg fill="none" className="stat-icon mb-3" viewBox="0 0 24 24">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"></path>
            </svg>
            <h2 className="display-6 fw-bold text-white">1.3K</h2>
            <p className="text-secondary-light">Users</p>
          </div>
        </div>
        <div className="col-md-3 col-sm-6 w-full" data-reveal-item>
          <div className="stat-card p-4 rounded h-100">
            <svg fill="none" className="stat-icon mb-3" viewBox="0 0 24 24">
              <path d="M3 18v-6a9 9 0 0118 0v6"></path>
              <path
                d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z">
              </path>
            </svg>
            <h2 className="display-6 fw-bold text-white">74</h2>
            <p className="text-secondary-light">Files</p>
          </div>
        </div>
        <div className="col-md-3 col-sm-6 w-full" data-reveal-item>
          <div className="stat-card p-4 rounded h-100">
            <svg fill="none" className="stat-icon mb-3" viewBox="0 0 24 24">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <h2 className="display-6 fw-bold text-white">46</h2>
            <p className="text-secondary-light">Places</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* FAQ Section (New) */}
  <section className="faq-section" data-reveal>
    <div className="container">
      <div className="row align-items-center">
        {/* Left Side: Image */}
        <div className="col-lg-5 mb-5 mb-lg-0">
          <div className="faq-image-container">
            {/* Clean placeholder, user can swap. Using cover6 as it's likely dark/elegant */}
            <img src="/img/mancover (1).png" className="img-fluid" alt="FAQ Presentation" />
          </div>
        </div>

        {/* Right Side: Accordion */}
        <div className="col-lg-6 offset-lg-1">
          <div className="faq-content">
            <h2>Frequently <span>Asked Questions</span></h2>

            <div className="accordion accordion-dark" id="faqAccordion">

              {/* Q1 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                    Are these fragrances unisex?
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse" aria-labelledby="headingOne"
                  data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Yes, our fragrances are designed to be unisex, suitable for anyone who enjoys a balanced blend of
                    notes, regardless of gender.
                  </div>
                </div>
              </div>

              {/* Q2 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    Do you provide samples or decants?
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo"
                  data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Yes, we offer samples and decants so you can experience the fragrance before purchasing the full
                    bottle.
                  </div>
                </div>
              </div>

              {/* Q3 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    How long does shipping take?
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree"
                  data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Shipping typically takes 5â€“7 business days, depending on your location.
                  </div>
                </div>
              </div>

              {/* Q4 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFour">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                    Return policy?
                  </button>
                </h2>
                <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour"
                  data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    We accept returns within 7 days of delivery for unopened or unused products. Please contact our
                    support team to initiate a return.
                  </div>
                </div>
              </div>

              {/* Q5 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFive">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                    Are the fragrances natural and paraben-free?
                  </button>
                </h2>
                <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive"
                  data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Yes, our fragrances are crafted without parabens and use high-quality natural ingredients wherever
                    possible, ensuring a safe and enjoyable experience.
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Contact & Map Section */}
  <section className="contact-section position-relative" data-reveal>

    <div className="map-container w-100 h-100 position-absolute top-0 start-0">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3619.116868560563!2d67.02770982537203!3d24.893994927907414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sD.V-151%2Cwaheedabad%2Cgulbahar%2Ckarachi!5e0!3m2!1sen!2s!4v1770943523741!5m2!1sen!2s"
        width="600" height="450" style={{border: "0"}} allowFullScreen="" loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"></iframe>
    </div>
    <div className="container px-5 py-5 position-relative z-index-1">
      <div className="row justify-content-end">
        <div className="col-lg-12 col-md-12 col-sm-12">
          <div className="contact-form-card p-4 rounded shadow-lg">
            <h2 className="mb-1 fw-bold">Feedback</h2>
            <p className="mb-4 small" style={{color: "#666"}}>We value your opinion. Let us know what you think.</p>
            <div className="mb-3">
              <label htmlFor="email" className="form-label small">Email</label>
              <input type="email" id="email" name="email" className="form-control" />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label small">Message</label>
              <textarea id="message" name="message" className="form-control" rows="5" style={{resize: "none"}}></textarea>
            </div>
            <button className="btn btn-primary w-100">Send Feedback</button>
            <p className="mt-3 x-small" style={{color: "#888"}}>Your feedback helps us improve our services.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Footer */}
  


 </>
}


