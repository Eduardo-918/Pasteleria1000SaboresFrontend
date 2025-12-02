import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../api/producto";
import { useCart } from "../contexts/CartContext";

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const pid = Number(id);

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { addToCar } = useCart();
  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => (prev < 10 ? prev + 1 : 10));
  };

  const goBack = () => {
    window.location.href = "/products";
  };

  useEffect(() => {
    setLoading(true);
    getProductById(pid)
      .then((data) => {
        setProduct({
          id: data.id,
          title: data.title,
          description: data.description,
          category: data.category,
          price: data.price,
          imageSrc: data.imageUrl,
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [pid]);

  if (loading) return <h2 className="text-center mt-5">Cargando producto...</h2>;
  if (!product) return <h2 className="text-center mt-5">Producto no encontrado</h2>;

  return (
    <div className="container mb-5 mt-5">
      <div className="row">
        {/* Imagen */}
        <div className="col-lg-6 mb-4">
          <div className="text-center">
            <img
              src={product.imageSrc}
              alt={product.title}
              className="img-fluid rounded shadow"
              style={{
                maxWidth: "100%",
                height: "450px",
                objectFit: "cover",
              }}
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/500x500?text=Sin+Imagen";
              }}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div className="product-info">
            <h1 className="titulo_producto">{product.title}</h1>

            <div className="description mb-4">
              <h3 className="fw-bold">Descripción</h3>
              <p className="texto-descripcion">{product.description}</p>
            </div>

            <div className="price-section mb-4">
              <h2 className="text-primary fw-bold d-flex justify-content-end mb-0">
                ${product.price.toLocaleString("es-CL")}
              </h2>
              <small className="text-muted d-flex justify-content-end">
                Precio por unidad
              </small>
            </div>

            <div className="quantity-section mb-4 d-flex justify-content-end align-items-center">
              <label htmlFor="cantidad" className="form-label fw-bold me-3">
                Cantidad:
              </label>

              <div className="input-group" style={{ width: "130px" }}>
                <button className="btn btn-outline-secondary btn-sm" onClick={decreaseQuantity}>
                  -
                </button>

                <input
                  type="number"
                  className="form-control text-center"
                  id="cantidad"
                  value={quantity}
                  readOnly
                  min="1"
                  max="10"
                />

                <button className="btn btn-outline-secondary btn-sm" onClick={increaseQuantity}>
                  +
                </button>
              </div>
            </div>

            <div className="d-flex flex-column gap-3 mt-4">
              <button className="btn btn-success botonsito btn-sm" onClick={goBack}>
                <i className="bi bi-arrow-left me-2"></i>Volver
              </button>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-primary botonsito btn-sm w-100"
                  onClick={() => addToCar(product, quantity)}
                >
                  <i className="bi bi-cart-plus me-2"></i>Agregar al carrito
                </button>

                <button className="btn btn-success botonsito btn-sm w-100">
                  <i className="bi bi-credit-card me-2"></i>Comprar ahora
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
