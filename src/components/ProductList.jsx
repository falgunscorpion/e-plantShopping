import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

const plants = {
  Indoor: [
    { id: 1, name: "Aloe Vera", price: 10, image: "https://via.placeholder.com/100" },
    { id: 2, name: "Snake Plant", price: 15, image: "https://via.placeholder.com/100" }
  ],
  Outdoor: [
    { id: 3, name: "Rose", price: 20, image: "https://via.placeholder.com/100" },
    { id: 4, name: "Tulip", price: 25, image: "https://via.placeholder.com/100" }
  ],
  Decorative: [
    { id: 5, name: "Bonsai", price: 50, image: "https://via.placeholder.com/100" },
    { id: 6, name: "Cactus", price: 12, image: "https://via.placeholder.com/100" }
  ]
};

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  return (
    <div>
      <Navbar />

      {Object.keys(plants).map(category => (
        <div key={category}>
          <h2>{category}</h2>

          {plants[category].map(p => {
            const inCart = cart.find(item => item.id === p.id);

            return (
              <div key={p.id}>
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p>${p.price}</p>

                <button
                  onClick={() => dispatch(addItem(p))}
                  disabled={inCart}
                >
                  {inCart ? "Added" : "Add to Cart"}
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default ProductList;