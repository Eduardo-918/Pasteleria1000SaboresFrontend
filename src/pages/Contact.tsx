import imagenLogo from "../Assets/images/cumpeo.png"
import '/src/assets/styles/Formulario.css';
export const Contact = () => {
  return (
    <>
      <main className="container my-5">

  {/* Logo y título */}
  <div className="text-center mb-4">
    <img
      src={imagenLogo}
      alt="mil sabores"
      width="120"
      height="120"
      style={{ display: "block", margin: "auto" }}
    />
  </div>

  {/* Formulario centrado */}
  <div className="row justify-content-center">
    <div className="col-lg-6">
      <form id="form-contacto">
        <div className="card shadow-sm border-0 rounded-4 div_formulario">
          <div className="text-center">
            <h1
              className="titulo"
              style={{ fontSize: "40px", marginBottom: "30px", color: "#FFF5E1" }}
            >
              Contacto
            </h1>
          </div>

          <div id="regAlert" className="alert d-none" role="alert"></div>

          <div className="card-body p-4">
            <label htmlFor="nombre" className="form-label">
              Nombre
            </label>
            <input
              type="text"
              className="form-control"
              id="nombre"
              placeholder="Ingresa tu nombre"
            />
          </div>

          <div className="card-body p-4">
            <label htmlFor="correo" className="form-label">
              Correo
            </label>
            <input
              type="text"
              className="form-control"
              id="correo"
              placeholder="Ingresa tu correo"
            />
          </div>

          <div className="card-body p-4">
            <label htmlFor="asunto" className="form-label">
              Asunto
            </label>
            <textarea
              className="form-control"
              id="asunto"
              rows={8}
              placeholder="Ingresa el asunto"
            ></textarea>
          </div>

          <div className="card-body p-4 text-center">
            <button type="submit" className="btn btn-success botonsito">
              Enviar
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</main>

    </>
  )
}
