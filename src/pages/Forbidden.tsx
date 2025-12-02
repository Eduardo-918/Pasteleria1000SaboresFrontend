import "../assets/styles/forbidden.css";
import { FiAlertTriangle } from "react-icons/fi";

function Forbidden() {
  return (
    <div className="forbidden-container">
      <div className="forbidden-card">
        <FiAlertTriangle className="forbidden-icon" />

        <h2 className="forbidden-title">Acceso No Autorizado</h2>

        <p className="forbidden-text">
          No tienes permisos para ver esta página.
        </p>

        <a href="/" className="forbidden-button">
          Volver al Inicio
        </a>
      </div>
    </div>
  );
}

export default Forbidden;
