import { useEffect, useState } from "react";
import { useCart } from "../contexts/CartContext";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "/src/assets/styles/NavBar.css";

export const NavBar = () => {
  const { items } = useCart();
  const navigate = useNavigate();

  const totalItems = items.reduce((ac, p) => ac + (p.qty ?? 1), 0);

  const [usuario, setUsuario] = useState<any>(null);

  useEffect(() => {
    const cargarUsuario = () => {
      const storedUser = localStorage.getItem("usuario");
      if (storedUser) {
        setUsuario(JSON.parse(storedUser).usuario);
      } else {
        setUsuario(null);
      }
    };

    cargarUsuario();
    window.addEventListener("storage", cargarUsuario);

    return () => window.removeEventListener("storage", cargarUsuario);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");

    window.dispatchEvent(new Event("storage"));

    navigate("/login"); 
  };

  return (
    <nav className="navbar navbar-expand-lg color">
      <div className="container-fluid">

        {/* LOGO */}
        <a className="navbar-brand bs-grid-header__logo" href="/" title="Pastelería 1000 Sabores">
          <img
            className="img-fluid"
            src="http://localhost:8080/uploads/cumpeo.png"
            alt="Logo"
            width="80"
            height="80"
            style={{ marginLeft: "20px" }}
          />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav me-auto" style={{ marginLeft: "20px" }}>
            <li className="nav-item">
              <NavLink to="/" className="nav-link" style={{ color: "antiquewhite" }}>
                Inicio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/products" className="nav-link" style={{ color: "antiquewhite" }}>
                Productos
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/us" className="nav-link" style={{ color: "antiquewhite" }}>
                Nosotros
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/blog" className="nav-link" style={{ color: "antiquewhite" }}>
                Blog
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link" style={{ color: "antiquewhite" }}>
                Contacto
              </NavLink>
            </li>
          </ul>

          <div className="mx-auto text-center">
            {usuario && (
              <span
                style={{
                  color: "antiquewhite",
                  fontSize: "40px",
                  fontWeight: "bold",
                  paddingRight: "330px"
                }}
              >
                Bienvenido, {usuario.nombre}
              </span>
            )}
          </div>

          <ul className="d-flex align-items-center gap-3 mb-0" style={{ marginRight: "20px" }}>

            <li className="list-unstyled position-relative">
              <Link className="text-light fs-4" to="/Cart">
                <i className="bi bi-cart3 botonsito"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                  {totalItems}
                </span>
              </Link>
            </li>

            {!usuario && (
              <>
                <li className="list-unstyled">
                  <Link to="/login" className="Btn botonsito">
                    Iniciar sesión
                  </Link>
                </li>

                <li className="list-unstyled">
                  <Link to="/register" className="Btn botonsito">
                    Registrarse
                  </Link>
                </li>
              </>
            )}

            {usuario && (
              <>
                <li className="list-unstyled">
                  <button className="Btn botonsito" onClick={handleLogout}>
                    Cerrar sesión
                  </button>
                </li>

                <li className="list-unstyled">
                  <Link
                    to="/admin"
                    className="Btn botonsito d-flex flex-column align-items-center"
                    style={{ textDecoration: "none" }}
                  >
                    <i className="bi bi-person-circle" style={{ fontSize: "1.6rem" }}></i>
                    <span>Admin</span>
                  </Link>
                </li>
              </>
            )}

          </ul>

        </div>
      </div>
    </nav>
  );
};
