export default function AlMarsoos() {
 return <>

    {/* Navigation */}
    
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
                <div className="card-body">
                    <h5 className="card-title">Rs 2,899</h5>
                    <a href=""> <button className="productBTN">Add To Card</button></a>
                </div>
            </div>
        </div>
        <div className="col">
            <div className="card h-100 productIMG">
                <img src="/img/Al-Marsoos1.jpeg" className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">Rs 2,899</h5>
                    <a href=""> <button className="productBTN">Add To Card</button></a>

                </div>
            </div>
        </div>
        <div className="col">
            <div className="card h-100 productIMG">
                <img src="/img/card1.png" className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">Rs 2,899</h5>
                    <a href=""> <button className="productBTN">Add To Card</button></a>
                </div>
            </div>
        </div>
    </div>
    {/*  */}


 </>
}
