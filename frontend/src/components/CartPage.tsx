import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="table mt-3">
            <thead>
              <tr>
                <th>Book</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {cart.map((item) => (
                <tr key={item.bookID}>
                  <td>{item.title}</td>

                  <td>
                    ${item.price.toFixed(2)}
                  </td>

                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      className="form-control"
                      style={{ width: "80px" }}
                      onChange={(e) =>
                        updateQuantity(
                          item.bookID,
                          Number(e.target.value)
                        )
                      }
                    />
                  </td>

                  <td>
                    $
                    {(item.price * item.quantity).toFixed(2)}
                  </td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        removeFromCart(item.bookID)
                      }
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h4 className="text-end">
            Total: ${cartTotal.toFixed(2)}
          </h4>
        </>
      )}

        <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/")}
        >
            Continue Shopping
        </button>
    </div>
  );
}

export default CartPage;