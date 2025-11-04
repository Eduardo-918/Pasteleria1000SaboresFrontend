import { Link } from "react-router-dom"
import imagenLogo from "../assets/images/cumpeo.png"


export const Footer = () => {
  return (
    <>
    <footer className="color text-footer-foregound mt-5">
        <div className="container">
            <div className="row">
                <div className="col-md-4 mb-4 mt-5 letra">
                    <img src={imagenLogo} alt="Logo Mil Sabores" width="120" className="mb-3"/>
                    <p>Mil Sabores - Pastelería Online que combina tradición, innovación y un toque dulce para cada ocasión.</p>
                </div>
                <div className="col-md-4 mb-4 mt-5 letra">
                    <h5 className="fw-bold">Enlaces</h5>
                    <ul className="list-unstyled">
                        <li><Link to="/">Inicio</Link></li>
                        <li><Link to="/products">Productos</Link></li>
                        <li><Link to="/us">Nosotros</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                        <li><Link to="/contact">Contacto</Link></li>
                    </ul>
                </div>
                <div className="col-md-4 mb-4 mt-5 letra">
                    <h5 className="fw-bold">Síguenos</h5>
                    <Link to="#" className="me-3"><i className="bi bi-facebook"></i></Link>
                    <Link to="#" className="me-3"><i className="bi bi-instagram"></i></Link>
                    <Link to="#" className="me-3"><i className="bi bi-twitter-x"></i></Link>
                    <Link to="#" className="me-3"><i className="bi bi-whatsapp"></i></Link>
                </div>
            </div>
            <div className="text-center">
                <p className="mb-0">© 2025 Mil Sabores | Todos los derechos reservados 🍰</p>
            </div>
        </div>
    </footer>
    </>
  )
}
