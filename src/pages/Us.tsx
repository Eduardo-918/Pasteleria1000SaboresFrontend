import ImagenPastel from '../assets/images/cheesecake.jpg';
import ImagenMuse from '../assets/images/mousse-de-chocolate-casera.jpg';
import ImagenTortaRoja from '../assets/images/torta roja.jpg';
export const Us = () => {
  return (
    <>
    <main className="container">
        
    <div className="container my-5">
 
  <div className="row align-items-center mb-5">
    <div className="col-12 col-lg-6">
      <h1>PASTELERÍA ONLINE</h1>
      <p>
        Nuestra pastelería online combina recetas tradicionales con historia y sabor, elaboradas a partir de preparaciones con origen familiar y cultural.
        Ofrecemos recomendaciones personalizadas según tus gustos y compras anteriores, para que siempre encuentres el postre perfecto.
        Además, cada pedido apoya a estudiantes de gastronomía y fortalece a la comunidad local, creando un impacto dulce dentro y fuera de la mesa.
      </p>
    </div>
    <div className="col-12 col-lg-6 text-center">
      <img src={ImagenPastel} className="img-fluid rounded" alt="Pastel" />
    </div>
  </div>

  
  <div className="row align-items-center mb-5 flex-lg-row-reverse">
    <div className="col-12 col-lg-6">
      <h1>Misión</h1>
      <p>
        Ofrecer una experiencia dulce y memorable a nuestros clientes, proporcionando tortas y productos
        de repostería de alta calidad para todas las ocasiones, mientras celebramos nuestras raíces
        históricas y fomentamos la creatividad en la repostería.
      </p>
    </div>
    <div className="col-12 col-lg-6 text-center">
      <img src= {ImagenMuse} className="img-fluid rounded" alt="Misión" />
    </div>
  </div>

  
  <div className="row align-items-center mb-5">
    <div className="col-12 col-lg-6">
      <h1>Visión</h1>
      <p>
        Convertirnos en la tienda online líder de productos de repostería en Chile, conocida por nuestra
        innovación, calidad y el impacto positivo en la comunidad, especialmente en la formación de nuevos
        talentos en gastronomía.
      </p>
    </div>
    <div className="col-12 col-lg-6 text-center">
      <img src= {ImagenTortaRoja} className="img-fluid rounded" alt="Visión" />
    </div>
  </div>
</div>
    </main>
    </>
  )
}
