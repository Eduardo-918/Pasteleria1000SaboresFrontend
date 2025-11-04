import { useCart } from "../contexts/CartContext";

export const Cart = () => {
  const { items, addToCar, removeItem, removeAllItem, clearCart } = useCart();

  // Calcular subtotal y total
  const getSubtotal = (price: number, qty: number) => price * qty;
  const getTotal = () =>
    items.reduce((acc, item) => acc + item.price * item.qty, 0);

  const formatPrice = (price: number) => `$${price.toLocaleString("es-CL")}`;

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🛒 Carrito de Compras</h2>

      {items.length > 0 && (
        <div className="d-flex justify-content-end mb-3">
          <button className="btn btn-outline-danger" onClick={clearCart}>
            <i className="bi bi-trash3"></i> Vaciar Carrito
          </button>
        </div>
      )}

      <div className="table-responsive">
        {items.length > 0 ? (
          <table className="table table-striped align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>Producto</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      width="100"
                      height="80"
                      style={{ objectFit: "cover", borderRadius: "10px" }}
                    />
                  </td>
                  <td>{item.title}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td>
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => removeItem(item.id)}
                      >
                        <i className="bi bi-dash"></i>
                      </button>
                      <span className="fw-bold">{item.qty}</span>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => addToCar(item)}
                      >
                        <i className="bi bi-plus"></i>
                      </button>
                    </div>
                  </td>
                  <td>{formatPrice(getSubtotal(item.price, item.qty))}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => removeAllItem(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan={4} className="text-end fw-bold">
                  Total:
                </td>
                <td colSpan={2} className="fw-bold">
                  {formatPrice(getTotal())}
                </td>
              </tr>
            </tbody>
          </table>
        ) : (
          <div className="alert alert-info text-center">
            <h4>Tu carrito está vacío</h4>
            <p>Agrega productos para comenzar tu compra 🍰</p>
          </div>
        )}
      </div>
    </div>
  );
};