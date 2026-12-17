import Link from 'next/link'

export default function Products() {
 return <>

  {/* Navigation */}
  
  <br /> <br /> <br />
  {/* ParfumCollection */}
  <div className="ParfumCollection" data-text-reveal>
    <h1>Parfum Collection</h1>
    <p>Luxury Perfumes Inspired by Arabian Depth & Western Modernity</p>
  </div>
  {/* Card***************** */}
  <div className="container">
    <div className="row row-cols-1 row-cols-md-3 g-1 productCard" data-reveal-stagger>
    <div className="col" data-reveal-item>
      <div className="card h-100 productIMG">
        <img src="/img/Al-marsoosbox.jpeg" className="card-img-top" alt="Al-Marsoos perfume box" />
        <div className="card-body text-center">
          <h5 className="card-title">Rs 2,999</h5>
          <Link href="/products/al-marsoos" className="productBTN perfume-btn">View fragrance</Link>
        </div>
      </div>
    </div>
    <div className="col" data-reveal-item>
      <div className="card h-100 productIMG">
        <img src="/img/Tuscan-Leatherbox.jpeg" className="card-img-top" alt="Tuscan Leather perfume box" />
        <div className="card-body text-center">
          <h5 className="card-title">Rs 2,899</h5>
          <Link href="/products/tuscan-leather" className="productBTN perfume-btn">View fragrance</Link>
        </div>
      </div>
    </div>
    <div className="col" data-reveal-item>
      <div className="card h-100 productIMG">
        <img src="/img/Aurabox.jpeg" className="card-img-top" alt="Aura perfume box" />
        <div className="card-body text-center">
          <h5 className="card-title">Rs 2,799</h5>
          <Link href="/products/aura" className="productBTN perfume-btn">View fragrance</Link>
        </div>
      </div>
    </div>
    </div>
  </div>
  {/* Footer */}
  

 </>
}

