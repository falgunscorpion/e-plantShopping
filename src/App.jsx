import { useState } from "react";
import ProductList from "./components/ProductList";

function App() {
  const [showPlants, setShowPlants] = useState(false);

  return (
    <div className="background-image">
      {!showPlants ? (
        <div>
          <h1>Paradise Nursery 🌿</h1>

          <button onClick={() => setShowPlants(true)}>
            Get Started
          </button>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;