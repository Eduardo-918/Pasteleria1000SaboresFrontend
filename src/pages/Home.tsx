import '../assets/styles/Home.css';
import { ProductListSimple } from '../components/ProductListSimple';

export default function Home() {
  return (
    <>
      <main className="container">

        {/* SECCIÓN NOSOTROS + CARRUSEL */}
        <div className="container m-auto">
          <div className="div_nosotros">

            {/* Carrusel */}
            <div
              id="carouselExampleInterval"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active" data-bs-interval="1000">
                  <img
                    src="http://localhost:8080/uploads/cheesecake.jpg"
                    className="d-block mx-auto img-fluid"
                    width={900}
                  />
                </div>

                <div className="carousel-item" data-bs-interval="2000">
                  <img
                    src="http://localhost:8080/uploads/cheesecake.jpg"
                    className="d-block mx-auto img-fluid"
                    width={900}
                  />
                </div>

                <div className="carousel-item">
                  <img
                    src="http://localhost:8080/uploads/mousse-de-chocolate-casera.jpg"
                    className="d-block mx-auto img-fluid"
                    alt="Mousse"
                    width={900}
                  />
                </div>
              </div>

              <button
                className="carousel-control-prev"
                justify-content="center"
                type="button"
                data-bs-target="#carouselExampleInterval"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Anterior</span>
              </button>

              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleInterval"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Siguiente</span>
              </button>
            </div>

            {/* Descripción */}
            <div className="div_descripcion">
              <h1>PASTELERÍA ONLINE</h1>
              <br />
              <p>
                Nuestra pastelería online combina recetas tradicionales con historia
                y sabor, elaboradas a partir de preparaciones con origen familiar y
                cultural. Ofrecemos recomendaciones personalizadas según tus gustos
                y compras anteriores, para que siempre encuentres el postre
                perfecto. Además, cada pedido apoya a estudiantes de gastronomía y
                fortalece a la comunidad local, creando un impacto dulce dentro y
                fuera de la mesa.
              </p>
            </div>

          </div>
        </div>

        {/* SECCIÓN PRODUCTOS DINÁMICOS */}
        <h1 className="titulo mt-5">Nuestros productos</h1>
        <ProductListSimple />

      </main>
    </>
  );
}
