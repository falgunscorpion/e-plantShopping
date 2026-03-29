import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty } from "../redux/CartSlice";
import Navbar from "./Navbar";

function CartItem() {
  const cart = useSelector(state => state.cart.cart);
  const dispatch = useDispatch();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div>
      <Navbar />
      <h2>Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>${item.price}</p>
          <p>Total: ${item.price * item.quantity}</p>

          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
          <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
          <button onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
        </div>
      ))}

      <h2>Total: ${total}</h2>

      <button onClick={() => alert("Coming Soon")}>Checkout</button>
      <a href="/plants">Continue Shopping</a>
    </div>
  );
}

export default CartItem;