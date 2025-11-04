import { useParams } from "react-router-dom";
import { products } from "../data/products";
import "/src/assets/styles/Products.css";
import { useCart } from "../contexts/CartContext";
import { useState } from "react";

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const pid = Number(id);
  const product = products.find((p) => p.id === pid);
  const { addToCar } = useCart();

  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => (prev < 10 ? prev + 1 : 10));
  };

  const buyNow = () => {
    console.log("Compra inmediata");
  };

  const goBack = () => {
    window.location.href = "/products";
  };

  if (!product) return <h2>Producto no encontrado</h2>;

  return (
    <div className="container mb-5 mt-5">
      <div className="row">
        <div className="col-lg-6 mb-4">
          <div className="text-center">
            <img
              src={product.imageSrc}
              alt={product.title}
              className="img-fluid rounded shadow"
              style={{
                maxWidth: "100%",
                height: "600px",
                maxHeight: "500px",
                objectFit: "cover",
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
                ${product.price}
              </h2>
              <small className="text-muted d-flex justify-content-end">
                Precio por unidad
              </small>
            </div>

            <div className="quantity-section mb-4 d-flex justify-content-end align-items-center">
              <label
                htmlFor="cantidad"
                className="form-label fw-bold me-3"
              >
                Cantidad:
              </label>
              <div className="input-group" style={{ width: "150px" }}>
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={decreaseQuantity}
                >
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
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={increaseQuantity}
                >
                  +
                </button>
              </div>
            </div>

            {/* Botones */}
            <div className="d-flex justify-content-between align-items-center">
              <button
                className="btn btn-success botonsito btn-lg"
                onClick={goBack}
              >
                <i className="bi bi-arrow-left me-2"></i>Volver
              </button>

              <div className="d-flex gap-3">
                <button
                  className="btn btn-primary botonsito btn-lg"
                  onClick={() => addToCar(product, quantity)}
                >
                  <i className="bi bi-cart-plus me-2"></i>Agregar al carrito
                </button>
                <button
                  className="btn btn-success botonsito btn-lg"
                  onClick={buyNow}
                >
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
