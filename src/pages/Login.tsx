import { useState } from "react";
import { api } from "../api/client";
import { useNavigate } from "react-router-dom";
import "/src/assets/styles/Formulario.css";

export const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    correo: "",
    password: "",
  });

  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await api.post("/usuarios/login", form);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("usuario", JSON.stringify(response.data));

      window.dispatchEvent(new Event("storage"));

      navigate("/");
    } catch (error) {
      setAlertMsg("Credenciales incorrectas");
      setAlertType("alert-danger");
    }
  };

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">

          <div className="card shadow-sm border-0 rounded-4 div_formulario" style={{ padding: "25px" }}>

            <div className="text-center">
              <h1
                className="titulo"
                style={{
                  fontSize: "40px",
                  marginBottom: "20px",
                  color: "#FFF5E1",
                }}
              >
                Iniciar Sesión
              </h1>
            </div>

            <div className="card-body p-3">

              {alertMsg && (
                <div className={`alert ${alertType}`} role="alert">
                  {alertMsg}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label" style={{ color: "#FFF5E1" }}>
                    Correo @duoc.cl
                  </label>
                  <input
                    name="correo"
                    className="form-control"
                    type="email"
                    placeholder="usuario@duoc.cl"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label" style={{ color: "#FFF5E1" }}>
                    Contraseña
                  </label>
                  <input
                    name="password"
                    className="form-control"
                    type="password"
                    required
                    onChange={handleChange}
                  />
                </div>

                <div className="d-grid gap-2 mt-4">

                  {/* AHORA SOLO USAMOS TU CLASE .botonsito */}
                  <button
                    type="submit"
                    className="btn botonsito"
                    style={{ fontWeight: "bold" }}
                  >
                    Ingresar
                  </button>
                  <a
                    href="/register"
                    className="text-center ya_tengo_cuenta"
                    style={{ color: "#FFF5E1" }}
                  >
                    ¿No tienes cuenta? Regístrate aquí
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
