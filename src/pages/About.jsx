import { Link } from 'react-router-dom'

export default function About() {
 return <>

  {/* Navigation */}
  
  <br /><br />
  {/*  */}
  {/*        About Us     */}
  <div className="sellingProdct">
    <div className="sellingProdctText">
      <h1>About Us</h1>
      <p>At Abdullah Parfum, we create long-lasting, premium-quality fragrances inspired by elegance, individuality, and
        timeless style.</p>
      <Link to="/products" className="perfume-btn" >Explore More</Link>
    </div>
  </div>

  {/* SECTION 1 */}
  <section className="about-section">
    <div className="container">

      <div className="about-text">
        <h2>Our <span>Story</span></h2>
        <p>
          Abdullah Parfum began with a simple yet powerful idea â€” to make luxury fragrances accessible to everyone,
          without compromising on quality or craftsmanship.
        </p>
        <p>
          We believe a great perfume does more than smell good; it inspires confidence, captures unforgettable
          moments, and becomes a true reflection of your personality.
        </p>

        <a href="#" className="btn">Find Your Signature Scent</a>
      </div>

      <div className="about-image">
        <img src="/img/Our Story.png" alt="Team Image" />
      </div>

    </div>
  </section>


  {/* SECTION 2 */}
  <section className="about-section reverse">
    <div className="container">


      <div className="about-text">
        <h2>What Makes <span>Us Different</span></h2>

        <p>
          We create fragrances using high-quality premium ingredients. Every scent is blended
          with rich, carefully balanced notes.
        </p>

        <ul className="features">
          <li><strong>Premium Quality:</strong> Imported fragrance oils for highest quality.</li>
          <li><strong>Long-Lasting Scents:</strong> Stay fresh all day.</li>
          <li><strong>Unique Blends:</strong> Crafted to reflect your personality.</li>
          <li><strong>Affordable Luxury:</strong> Premium quality at the best price.</li>
        </ul>

      </div>


      <div className="about-image">
        <img src="/img/What Makes.jpg" alt="Perfume Image" />
      </div>

    </div>
  </section>

  {/* SECTION 3 */}

  {/* About  */}
  <div className="aboutDIV">
    <h1>The Art of Timeless Fragrance</h1>
    <p>
      At Abdullah Parfum, we craft more than just fragrances â€” we create
      experiences. Our artisan perfume house is built on passion, precision,
      and authenticity. We specialize in creating and refining exclusive
      clones of world-renowned perfumes, bringing you luxurious scents that
      rival the originals in depth and quality. Each fragrance is carefully
      composed using the finest aroma oils and natural ingredients â€” from deep
      Oud and warm Amber, to elegant Rose, Citrus, and Woody notes â€” ensuring
      a timeless, captivating trail that lasts all day. Every bottle is
      hand-blended in small batches, checked for perfection, and designed to
      deliver sophistication with every spray. At Abdullah Parfum, we blend
      classic artistry with modern elegance, so your scent isnâ€™t just a
      perfume. âœ¨ Abdullah Parfum â€” Where Refinement Meets Identity.
    </p>
    <Link to="/products" className="perfume-btn" >
      Find Your Signature Scent
    </Link>

  </div>
  {/* Footer */}
  

 </>
}
