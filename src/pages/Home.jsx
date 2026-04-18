import React, { useState } from "react";

export default function Home() {
  const menuItems = [
    { id: 1, name: "Margherita Pizza", category: "Pizza", price: 299 },
    { id: 2, name: "Veg Burger", category: "Burger", price: 149 },
    { id: 3, name: "White Sauce Pasta", category: "Pasta", price: 249 },
    { id: 4, name: "Cold Coffee", category: "Drinks", price: 99 },
  ];

  const [filter, setFilter] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredItems =
    filter === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === filter);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const orderNow = () => {
    alert("Your order has been placed successfully!");
    setCart([]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="page">
      <h1>Welcome to FoodieHub</h1>
      <p>Explore our delicious menu</p>

      <h2>🛒 Cart Items: {cart.length}</h2>

      <div className="filters">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Pizza")}>Pizza</button>
        <button onClick={() => setFilter("Burger")}>Burger</button>
        <button onClick={() => setFilter("Pasta")}>Pasta</button>
        <button onClick={() => setFilter("Drinks")}>Drinks</button>
      </div>

      <div className="menu-grid">
        {filteredItems.map((item) => (
          <div className="menu-card" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <h4>₹{item.price}</h4>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="cart-section">
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items added.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                {item.name} - ₹{item.price}
              </div>
            ))}
            <h3>Total: ₹{totalPrice}</h3>
            <button className="order-btn" onClick={orderNow}>
              Order Now
            </button>
          </>
        )}
      </div>
    </div>
  );
}