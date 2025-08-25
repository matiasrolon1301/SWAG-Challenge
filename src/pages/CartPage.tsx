import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./CartPage.css";

const CartPage = () => {
  const { cart, addToCart, removeFromCart, clearCart } =
    useContext(CartContext);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.basePrice * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      minimumFractionDigits: 0,
    }).format(price);

  if (cart.length === 0)
    return (
      <div className="cart-page container empty">
        <h2>Tu carrito está vacío</h2>
        <p>Agrega productos para verlos aquí.</p>
      </div>
    );

  return (
    <div className="cart-page container">
      <h2>Carrito de Compras</h2>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio Unitario</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.product.id}>
              <td className="product-cell">
                <div className="image-placeholder">
                  <span className="material-icons">image</span>
                </div>
                <span className="product-name">{item.product.name}</span>
              </td>
              <td>{formatPrice(item.product.basePrice)}</td>
              <td>
                <div className="quantity-selector">
                  <button
                    className="quantity-btn"
                    onClick={() =>
                      addToCart(
                        item.product,
                        Math.max(1, item.quantity - 1) - item.quantity
                      )
                    }
                  >
                    <span className="material-icons">remove</span>
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => {
                      const qty = Math.max(
                        1,
                        Math.min(10000, parseInt(e.target.value) || 1)
                      );
                      addToCart(item.product, qty - item.quantity);
                    }}
                    className="quantity-input"
                  />
                  <button
                    className="quantity-btn"
                    onClick={() =>
                      addToCart(item.product, item.quantity + 1 - item.quantity)
                    }
                  >
                    <span className="material-icons">add</span>
                  </button>
                </div>
              </td>
              <td>{formatPrice(item.product.basePrice * item.quantity)}</td>
              <td>
                <button
                  className="btn btn-secondary delete-btn"
                  onClick={() => removeFromCart(item.product.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <h3>Resumen</h3>
        <p>
          Total: <strong>{formatPrice(totalPrice)}</strong>
        </p>
        <button className="btn btn-primary" onClick={clearCart}>
          Vaciar Carrito
        </button>
      </div>
    </div>
  );
};

export default CartPage;
