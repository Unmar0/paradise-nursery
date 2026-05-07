import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plantCategories = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        price: 15,
        image:
          "https://images.unsplash.com/photo-1593482892290-f54927ae2b60?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 2,
        name: "Peace Lily",
        price: 18,
        image:
          "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 3,
        name: "Spider Plant",
        price: 12,
        image:
          "https://images.unsplash.com/photo-1620127682229-33388276e540?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 4,
        name: "Aloe Vera",
        price: 14,
        image:
          "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 5,
        name: "Boston Fern",
        price: 20,
        image:
          "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 6,
        name: "Areca Palm",
        price: 25,
        image:
          "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    category: "Succulents",
    plants: [
      {
        id: 7,
        name: "Echeveria",
        price: 10,
        image:
          "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 8,
        name: "Jade Plant",
        price: 16,
        image:
          "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 9,
        name: "Zebra Haworthia",
        price: 13,
        image:
          "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 10,
        name: "Burro's Tail",
        price: 17,
        image:
          "https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 11,
        name: "String of Pearls",
        price: 19,
        image:
          "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 12,
        name: "Sedum Plant",
        price: 11,
        image:
          "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
  {
    category: "Flowering Plants",
    plants: [
      {
        id: 13,
        name: "Orchid",
        price: 28,
        image:
          "https://images.unsplash.com/photo-1566907225471-013c3b76b673?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 14,
        name: "Anthurium",
        price: 24,
        image:
          "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 15,
        name: "African Violet",
        price: 14,
        image:
          "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 16,
        name: "Begonia",
        price: 15,
        image:
          "https://images.unsplash.com/photo-1526397751294-331021109fbd?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 17,
        name: "Kalanchoe",
        price: 13,
        image:
          "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 18,
        name: "Christmas Cactus",
        price: 18,
        image:
          "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=600&q=80",
      },
    ],
  },
];

function ProductList({ setPage }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isInCart = (id) => {
    return cartItems.some((item) => item.id === id);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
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

      <main className="container">
        <h1>Our Houseplants</h1>

        {plantCategories.map((category) => (
          <section key={category.category}>
            <h2 className="category-title">{category.category}</h2>

            <div className="product-grid">
              {category.plants.map((plant) => (
                <div className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>

                  <button
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.id)}
                  >
                    {isInCart(plant.id) ? "Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;