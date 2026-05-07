import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} from "./CartSlice";

function CartItem({ setPage }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const totalAmount = cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const handleCheckout = () => {
    alert("Checkout Coming Soon!");
  };

  return (
    <div>
      <nav className="navbar">
        <h2>Paradise Nursery</h2>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("plants")}>Plants</button>
          <button onClick={() => setPage("cart")}>
            Cart <span className="cart-count">{totalItems}</span>
          </button>
        </div>
      </nav>

      <main className="cart-page">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div>
            <p>Your cart is empty.</p>
            <button className="continue-btn" onClick={() => setPage("plants")}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <div>
            <h2>Total Cart Amount: ${totalAmount}</h2>

            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>Unit Price: ${item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Total Cost: ${item.price * item.quantity}</p>

                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => dispatch(increaseQuantity(item.id))}>
                      +
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => dispatch(removeItem(item.id))}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
            </button>

            <button className="continue-btn" onClick={() => setPage("plants")}>
              Continue Shopping
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default CartItem;