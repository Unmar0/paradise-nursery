import { useState } from "react";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      {page === "home" && (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <p>Your online destination for beautiful indoor houseplants.</p>

            <AboutUs />

            <button className="get-started-btn" onClick={() => setPage("plants")}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {page === "plants" && <ProductList setPage={setPage} />}
      {page === "cart" && <CartItem setPage={setPage} />}
    </div>
  );
}

export default App;