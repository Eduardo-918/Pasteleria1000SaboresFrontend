import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "/src/assets/styles/Register.css";

export const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<{ [key: string]: string }>({
    rut: "",
    nombre: "",
    apellido: "",
    fechaNacimiento: "",
    correo: "",
    password: "",
    telefono: "",
    direccion: "",
  });

  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateField = (id: string, value: string) => {
    let error = "";

    switch (id) {
      case "rut":
        if (!/^\d{7,8}-[\dkK]$/.test(value))
          error = "Formato de RUT inválido. Ej: 12345678-9";
        break;

      case "nombre":
        if (!value.trim()) error = "El nombre es obligatorio.";
        break;

      case "apellido":
        if (!value.trim()) error = "El apellido es obligatorio.";
        break;

      case "fechaNacimiento":
        if (!value.trim()) {
          error = "La fecha es obligatoria.";
        } else {
          const hoy = new Date();
          const nac = new Date(value);
          const edad =
            hoy.getFullYear() -
            nac.getFullYear() -
            (hoy < new Date(hoy.getFullYear(), nac.getMonth(), nac.getDate()) ? 1 : 0);

          if (edad < 18) error = "Debes ser mayor de 18 años.";
        }
        break;

      case "correo":
        const dominios = ["@duocuc.cl", "@gmail.com", "@profesor.duoc.cl"];
        if (!dominios.some((d) => value.endsWith(d))) {
          error =
            "Correo debe terminar en @duocuc.cl, @gmail.com o @profesor.duoc.cl.";
        }
        break;

      case "password":
        const regexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!regexPass.test(value)) {
          error =
            "Debe tener 8 caracteres, mayúscula, minúscula y número.";
        }
        break;

      case "passwordConfirm":
        if (value !== form.password) error = "Las contraseñas no coinciden.";
        break;

      case "direccion":
        if (!value.trim()) error = "La dirección es obligatoria.";
        break;
    }

    setErrors((prev) => ({ ...prev, [id]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm({ ...form, [id]: value });
    validateField(id, value);
  };

  const handleConfirmPassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPasswordConfirm(value);
    validateField("passwordConfirm", value);
  };

  const inputClass = (id: string) => {
    const value = id === "passwordConfirm" ? passwordConfirm : form[id];
    if (!value) return "";
    return errors[id] ? "is-invalid" : "is-valid";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    Object.keys(form).forEach((key) => validateField(key, form[key]));
    validateField("passwordConfirm", passwordConfirm);

    const hayErrores = Object.entries(errors).some(
      ([key, value]) => key !== "telefono" && value !== ""
    );

    if (hayErrores) {
      alert("Corrige los errores antes de continuar.");
      return;
    }

    const usuarioEnviar = {
      rut: form.rut,
      nombre: form.nombre,
      apellido: form.apellido,
      correo: form.correo,
      password: form.password,
      telefono: form.telefono, 
      fechaNacimiento: form.fechaNacimiento,
      direccion: form.direccion,
      tipoUsuario: "Cliente"
    };

    try {
      const response = await fetch("http://localhost:8080/api/v1/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuarioEnviar)
      });

      if (!response.ok) throw new Error("Error en el registro");

      alert("Usuario registrado correctamente");
      navigate("/login");

    } catch (error) {
      console.error("ERROR BACKEND:", error);
      alert("Error al registrar usuario.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center mt-5"
      style={{ backgroundColor: "#FFF5E1", minHeight: "100vh" }}>
      
      <div className="card shadow-sm border-0 rounded-4 div_formulario"
        style={{ width: "100%", maxWidth: "500px" }}>
        
        <div className="card-body">
          <h1 className="titulo" style={{ fontSize: '40px', marginBottom: '30px', color: '#FFF5E1'}}>Registrarse</h1>

          <form onSubmit={handleSubmit} noValidate>


            <div className="mb-3">
              <label htmlFor="rut" className="form-label">RUT</label>
              <input id="rut" placeholder="Ej: 12345678-9" className={`form-control ${inputClass("rut")}`} onChange={handleChange}/>
              <div className="invalid-feedback">{errors.rut}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" className={`form-control ${inputClass("nombre")}`} onChange={handleChange}/>
              <div className="invalid-feedback">{errors.nombre}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="apellido">Apellido</label>
              <input id="apellido" className={`form-control ${inputClass("apellido")}`} onChange={handleChange}/>
              <div className="invalid-feedback">{errors.apellido}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="fechaNacimiento">Fecha de nacimiento</label>
              <input id="fechaNacimiento" type="date" className={`form-control ${inputClass("fechaNacimiento")}`} onChange={handleChange}/>
              <div className="invalid-feedback">{errors.fechaNacimiento}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="correo">Correo</label>
              <input id="correo" type="email" className={`form-control ${inputClass("correo")}`} onChange={handleChange}/>
              <div className="invalid-feedback">{errors.correo}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="telefono">Teléfono</label>
              <input id="telefono" className="form-control" onChange={handleChange} placeholder="Opcional"/>
            </div>

            <div className="mb-3">
              <label htmlFor="direccion">Dirección</label>
              <input id="direccion" className={`form-control ${inputClass("direccion")}`} onChange={handleChange} placeholder="Opcional"/>
              <div className="invalid-feedback">{errors.direccion}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="password">Contraseña</label>
              <input id="password" type="password" className={`form-control ${inputClass("password")}`} onChange={handleChange}/>
              <div className="invalid-feedback">{errors.password}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="passwordConfirm">Repetir contraseña</label>
              <input id="passwordConfirm" type="password" className={`form-control ${inputClass("passwordConfirm")}`} onChange={handleConfirmPassword}/>
              <div className="invalid-feedback">{errors.passwordConfirm}</div>
            </div>

            <div className="d-grid gap-2 mt-5">
              <button type="submit" className="btn btn-success botonsito">Crear cuenta</button>
              <a href="/login" className="text-center ya_tengo_cuenta">¿Ya tienes cuenta? Inicia sesión aquí</a>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;