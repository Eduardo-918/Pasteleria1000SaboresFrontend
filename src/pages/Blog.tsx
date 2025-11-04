import imagenRecordGuinness from "../assets/images/record_guinness.png";
import imagenMilPasteles from "../assets/images/mil_pasteles.png";

export const Blog = () => {
  return (
   <>
   <main className="container">
   <h1 className="titulo">Noticias Importantes</h1>
<div className="div_blog">
    <div className="div_blog_texto">
        <h1>Caso Curioso #1</h1>
        <br/>
        <p>
            Pastelería 1000 Sabores es reconocida por su participación en el récord Guinness de 1995, 
            cuando colaboró en la creación de la torta más grande del mundo, 
            un pastel de más de 10 metros de diámetro y que pesó más de 23 toneladas, 
            el cual fue repartido entre más de 500,000 personas en todo Chile, 
            convirtiendo a la pastelería en un símbolo de celebración y unión nacional.
        </p>
        <a className="btn btn-primary boton_blog">Leer más</a>
    </div>
    <div>
        <img src={imagenRecordGuinness} alt="Record Guinness"/>
    </div>
</div>

<div className="div_blog">
    <div className="div_blog_texto">
        <h1>Caso Curioso #2</h1>
        <br/>
        <p>
            En 2010, la pastelería organizó un evento llamado "El día de los 1000 sabores", 
            donde en una sola jornada se vendieron más de 100 variedades distintas de tortas y pasteles, 
            lo que según registros internos de la empresa, fue un récord nacional de diversidad de productos vendidos en un día, 
            difundiendo así la cultura y creatividad repostera chilena.
        </p>
        <a href="#" className="btn btn-primary boton_blog">Leer más</a>
    </div>
    <div>
        <img src={imagenMilPasteles} alt="Mil Pasteles"/>
    </div>
</div>
   </main>
   </>
  )
}
