import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  return <nav className="navbar navbar-expand-lg fixed-top">
    <div className="container">
      <Link className="navbar-brand" to="/"><img src="/img/bkLogo.png" alt="Abdullah Perfumes Logo" height="50" /></Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon" /></button>
      <div className="collapse navbar-collapse" id="navbarContent">
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
          <li className="nav-item"><NavLink end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/">Home</NavLink></li>
          <li className="nav-item"><NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/about">About</NavLink></li>
          <li className="nav-item"><NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/products">Products</NavLink></li>
          <li className="nav-item"><NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/contact">Contact</NavLink></li>
        </ul>
        <form className="d-flex ms-lg-3" role="search" onSubmit={event => event.preventDefault()}><input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" /><button className="btn btn-search" type="submit">Search</button></form>
      </div>
    </div>
  </nav>
}
