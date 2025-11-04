import '/src/assets/styles/Formulario.css';

export const Login = () => {
  return (
    <>
    <main className="container py-5">
    <div className="row justify-content-center">
      <div className="col-lg-6">
        <div className="card shadow-sm border-0 rounded-4 div_formulario">
          <div className="text-center">
              <h1 className="titulo" style={{ fontSize: '40px', marginBottom: '30px', color: '#FFF5E1'}}>
                Iniciar Sesión
              </h1>
            </div>
          <div className="card-body p-4">
            <div id="loginAlert" className="alert d-none" role="alert"></div>
            <form id="formLogin" >
              <div className="mb-3">
                <label  className="form-label">Correo @duoc.cl</label>
                <input id="loginCorreo" className="form-control" type="email" placeholder="usuario@duoc.cl" required/>
                <div className="invalid-feedback">Ingresa tu correo @duoc.cl</div>
              </div>
              <div className="mb-3">
                <label  className="form-label">Contraseña</label>
                <input id="loginPass" className="form-control" type="password" required/>
                <div className="invalid-feedback">Ingresa tu contraseña.</div>
              </div>
              <div className="d-grid gap-2 mt-4">
                <button type="submit" className="btn btn-primary botonsito" >Ingresar</button>
                <a href="/register" className="text-center ya_tengo_cuenta" >No tienes cuenta? Regístrate aquí</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </main>
    </>
  )
}
