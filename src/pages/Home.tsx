import imagenCheesecake from '../assets/images/cheesecake.jpg';
import imagenTiramisu from '../assets/images/Classic_Tiramisu_L.jpg';
import '../assets/styles/Home.css';
import imagenCheesecake2 from '../assets/images/cheesecake.jpg';
import imagenMousse from '../assets/images/mousse-de-chocolate-casera.jpg'; 
import imagenTortaRoja from '../assets/images/torta roja.jpg';
import imagenTartaSantiago from '../assets/images/Torta-de-santiago-1fp.jpg';
import imagenTortaCircularManjar from '../assets/images/descarga (1).jpg';


export default function Home() {
  return (
    <>
    <main className="container">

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
                  src={imagenTortaRoja}
                  className="d-block mx-auto img-fluid"
                  alt="Torta Roja"
                  width={900}
                />
              </div>

              <div className="carousel-item" data-bs-interval="2000">
                <img
                  src={imagenCheesecake2}
                  className="d-block mx-auto img-fluid"
                  alt="Cheesecake"
                  width={900}
                />
              </div>

              <div className="carousel-item">
                <img
                  src={imagenMousse}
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

      {/* SECCIÓN PRODUCTOS */}
      <h1 className="titulo mt-5">Nuestros productos</h1>

      <div className="container mt-4">
        <div className="row justify-content-center g-4">

          {/* Producto 1 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="prueba">
              <div className="xd h-100">
                <img
                  src={imagenCheesecake}
                  className="card-img-top"
                  alt="Cheesecake sin azúcar"
                />
                <div className="card-body">
                  <h5 className="card-title">Cheesecake sin azúcar</h5>
                  <p className="card-text">
                    Suave y cremoso, este cheesecake es una opción perfecta para disfrutar sin culpa.
                  </p>
                  <p className="card-price">Precio: $47.000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Producto 2 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="prueba">
              <div className="xd h-100">
                <img
                  src={imagenTartaSantiago}
                  className="card-img-top"
                  alt="Tarta de Santiago"
                />
                <div className="card-body">
                  <h5 className="card-title">Tarta de Santiago</h5>
                  <p className="card-text">
                    Tradicional tarta española hecha con almendras, azúcar, y huevos, una delicia clásica.
                  </p>
                  <p className="card-price">Precio: $6.000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Producto 3 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="prueba">
              <div className="xd">
                <img
                  src={imagenTiramisu}
                  className="card-img-top"
                  alt="Tiramisú clásico"
                />
                <div className="card-body">
                  <h5 className="card-title">Tiramisú clásico</h5>
                  <p className="card-text">
                    Capas de café, mascarpone y cacao, el final perfecto para cualquier comida.
                  </p>
                  <p className="card-price">Precio: $5.500</p>
                </div>
              </div>
            </div>
          </div>

          {/* Producto 4 */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="prueba">
              <div className="xd h-100">
                <img
                  src={imagenTortaCircularManjar}
                  className="card-img-top"
                  alt="Torta Circular de Manjar"
                />
                <div className="card-body">
                  <h5 className="card-title">Torta Circular de Manjar</h5>
                  <p className="card-text">
                    Torta tradicional chilena con manjar y nueces, un deleite clásico.
                  </p>
                  <p className="card-price">Precio: $42.000</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main>
    </>);
}
