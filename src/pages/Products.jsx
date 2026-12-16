import { Link } from 'react-router-dom'

export default function Products() {
 return <>

  {/* Navigation */}
  
  <br /> <br /> <br />
  {/* ParfumCollection */}
  <div className="ParfumCollection">
    <h1>Parfum Collection</h1>
    <p>Luxury Perfumes Inspired by Arabian Depth & Western Modernity</p>
  </div>
  {/* Card***************** */}
  <div className="row row-cols-1 row-cols-md-3 g-1 productCard">
    <div className="col">
      <div className="card h-100 productIMG">
        <img src="/img/Al-marsoosbox.jpeg" className="card-img-top" alt="..." />
        <div className="card-body text-center">
          <h5 className="card-title">Rs 2,999</h5>
          <Link to="/products/al-marsoos" >
            <button className="productBTN perfume-btn">Add To Card</button></Link>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 productIMG">
        <img src="/img/Tuscan-Leatherbox.jpeg" className="card-img-top" alt="..." />
        <div className="card-body text-center">
          <h5 className="card-title">Rs 2,899</h5>
          <Link to="/products/tuscan-leather" >
            <button className="productBTN perfume-btn">Add To Card</button></Link>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 productIMG">
        <img src="/img/Aurabox.jpeg" className="card-img-top" alt="..." />
        <div className="card-body text-center">
          <h5 className="card-title">Rs 2,799</h5>
          <Link to="/products/aura" >
            <button className="productBTN perfume-btn">Add To Card</button></Link>
        </div>
      </div>
    </div>
  </div>
  {/* Footer */}
  

 </>
}
