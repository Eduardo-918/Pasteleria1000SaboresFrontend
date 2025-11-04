import { NavLink, Link } from "react-router-dom";
import imagen from "../assets/images/cumpeo.png";
import '../assets/styles/NavBar.css';
import { useCart } from "../contexts/CartContext";

export const NavBar = () => {
    const {items} = useCart();
  const totalItems = items.reduce(
    (acumulador, producto) => acumulador + producto.qty, 0
  );

  return (
    <>
      <nav className="navbar navbar-expand-lg color">
        <div className="container-fluid">
          <a className="navbar-brand bs-grid-header__logo" href="/" title="Pasteleria 1000 Sabores">
            <img 
              data-bs="header.logo" 
              className="img-fluid" 
              src={imagen} 
              title="Pasteleria 1000 Sabores"
              alt="Logo de la pasteleria" 
              width="80px" 
              height="80px" 
              style={{marginLeft: "20px"}}
            />
          </a>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" 
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav" style={{justifyContent: "left", marginRight: "auto", marginLeft: "20px"}}>
              <li className="nav-item">
                <NavLink 
                  to="/" 
                  className="nav-link" 
                  style={{color: "antiquewhite"}}
                >
                  Inicio
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/products" 
                  className="nav-link" 
                  style={{color: "antiquewhite"}}
                >
                  Productos
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/us" 
                  className="nav-link" 
                  style={{color: "antiquewhite"}}
                >
                  Nosotros
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/blog" 
                  className="nav-link" 
                  style={{color: "antiquewhite"}}
                >
                  Blog
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/contact" 
                  className="nav-link" 
                  style={{color: "antiquewhite"}}
                >
                  Contacto
                </NavLink>
              </li>
            </ul>
            
            <ul className="d-flex gap-2 mb-0">
              <li className="list-unstyled mt-2">
                 <Link
                className="text-light fs-4 position-relative"
                to="/Cart"
                aria-label="Ver Carrito de Compras"
              >
                <i className="bi bi-cart3 botonsito"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary cart-badge-sm ">
                  {totalItems}
                  <span className="visually-hidden botonsito">
                    Productos en el carrito
                  </span>
                </span>
              </Link>
            
              </li>
              <br />
              <li className="list-unstyled">
                <Link to="/login" className="btn btn-primary botonsito">
                  Iniciar sesión
                </Link>
              </li>
              <li className="list-unstyled">
                <Link to="/register" className="btn btn-success botonsito">
                  Registrarse
                </Link>

              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
