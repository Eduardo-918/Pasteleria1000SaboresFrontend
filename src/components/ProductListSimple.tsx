import { useEffect, useState } from "react";
import { getProducts } from "../api/producto";
import { type Product } from "../contexts/CartContext";

export const ProductListSimple = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => {
        const mapped = data.map((p: any) => ({
          id: p.id,
          title: p.title,
          description: p.description,
          category: p.category,
          price: p.price,
          imageSrc: p.imageUrl
        }));
        setProducts(mapped);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando productos:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando productos...</p>;
  if (products.length === 0) return <p>No hay productos disponibles.</p>;

  return (
    <section className="container my-4">
      <div className="row gy-4">

        {products.map((p) => (
          <div key={p.id} className="col-lg-3 col-md-6 col-12">
            <div className="prueba">
              <div className="xd">

                <img
                  src={p.imageSrc}
                  className="card-img-top"
                  alt={p.title}
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/200x200?text=Sin+Imagen";
                  }}
                />

                <div className="card-body">
                  <h5 className="card-title">{p.title}</h5>

                  <p className="card-text">{p.description}</p>

                  <p className="card-price">
                    Precio: ${p.price.toLocaleString("es-CL")}
                  </p>
                </div>

              </div>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};
