import '/src/assets/styles/Formulario.css';

export const Register = () => {
  return (
    <>
      <div 
        className="d-flex justify-content-center align-items-center" 
        style={{
          backgroundColor: '#FFF5E1',
          minHeight: '100vh',
          padding: '20px'
        }}
      >
        <div 
          className="card shadow-sm border-0 rounded-4 div_formulario" 
          style={{ 
            width: '100%', 
            maxWidth: '500px'  
          }}
        >
          <div className="card-body p-4">
            <div className="text-center mb-4">
              <h1 className="titulo" style={{ fontSize: '40px', marginBottom: '30px', color: '#FFF5E1'}}>
                Registrarse
              </h1>
            </div>

            <div id="regAlert" className="alert d-none" role="alert"></div>

            <form id="formRegistro" noValidate>
              <div className="mb-3">
                <label className="form-label" htmlFor="rut">Rut</label>
                <input id="rut" className="form-control" type="text" maxLength={10} placeholder="Ej: 12345678-9" required/>
                <div className="invalid-feedback">Sólo considerar números y letra (k) con guion y sin espacios, máximo 10 caracteres.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="nombre">Nombres</label>
                <input id="nombre" className="form-control" type="text" maxLength={50} placeholder="Ej: Arturo Prat" required/>
                <div className="invalid-feedback">Sólo letras y espacios, máximo 50 caracteres.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="apellido">Apellidos</label>
                <input id="apellido" className="form-control" type="text" maxLength={50} placeholder="Ej: Pérez" required/>
                <div className="invalid-feedback">Sólo letras y espacios, máximo 50 caracteres.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="correo">Correo</label>
                <input id="correo" className="form-control" type="email" placeholder="example@duoc.cl" required/>
                <div className="invalid-feedback">Debe ser un correo válido @duoc.cl y no estar registrado.</div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="password">Contraseña</label>
                  <input id="password" className="form-control" type="password" required/>
                  <div className="form-text" style={{color: '#ffffffff'}}>Mín. 8, con mayúscula, minúscula, número y símbolo.</div>
                  <div className="invalid-feedback">La contraseña no cumple los requisitos.</div>
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="password2">Repetir contraseña</label>
                  <input id="password2" className="form-control" type="password" required/>
                  <div className="invalid-feedback">Las contraseñas no coinciden.</div>
                </div>
              </div>

              <div className="mb-3 mt-3">
                <label className="form-label" htmlFor="telefono">Teléfono (opcional)</label>
                <input id="telefono" className="form-control" type="tel" placeholder="+56 9 1234 5678"/>
                <div className="invalid-feedback">Ingresa un teléfono válido (7-15 dígitos/símbolos).</div>
              </div>

              <div className="mb-3 mt-3">
                <label className="form-label" htmlFor="fecNacimiento">Fecha de Nacimiento (opcional)</label>
                <input id="fecNacimiento" className="form-control" type="date"/>
                <div className="invalid-feedback">Fecha de Nacimiento no válida.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="region">Región</label>
                <select id="region" className="form-select" required>
                  <option value="">Selecciona tu región…</option>
                </select>
                <div className="invalid-feedback">Selecciona una región.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="comuna">Comuna</label>
                <select id="comuna" className="form-select" required>
                  <option value="">Selecciona tu comuna…</option>
                </select>
                <div className="invalid-feedback">Selecciona una comuna.</div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="direccion">Dirección</label>
                <input id="direccion" className="form-control" type="text" maxLength={300} placeholder="Ej: Av. Siempre Viva 123" required/>
                <div className="invalid-feedback">Sólo letras, espacios y números, máximo 300 caracteres.</div>
              </div>

              <div className="d-grid gap-2 mt-5">
                <button type="submit" className="btn btn-success botonsito">Crear cuenta</button>
                <a href="/login" className="text-center ya_tengo_cuenta">Ya tienes cuenta? Inicia sesión aquí</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
