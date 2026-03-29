import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import Navbar from "./Navbar";

const plants = [
  { id: 1, name: "Aloe Vera", price: 10, category: "Indoor" },
  { id: 2, name: "Snake Plant", price: 15, category: "Indoor" },
  { id: 3, name: "Rose", price: 20, category: "Outdoor" },
  { id: 4, name: "Tulip", price: 25, category: "Outdoor" },
  { id: 5, name: "Bonsai", price: 50, category: "Decorative" },
  { id: 6, name: "Cactus", price: 12, category: "Decorative" },
];

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.cart);

  return (
    <div>
      <Navbar />
      {plants.map(p => {
        const inCart = cart.find(item => item.id === p.id);

        return (
          <div key={p.id}>
            <h3>{p.name}</h3>
            <p>${p.price}</p>

            <button
              onClick={() => dispatch(addToCart(p))}
              disabled={inCart}
            >
              {inCart ? "Added" : "Add to Cart"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ProductList;