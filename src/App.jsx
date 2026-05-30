import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import RestaurantDetail from "./components/RestaurantDetail";
import Cart from "./components/Cart";
import AddRestaurant from "./components/AddRestaurant";
import OrderNow from "./components/OrderNow";
import "./App.css";

function OrderPage() {
  const location = useLocation();
  const item = location.state;

  if (!item) {
    return <h2>No item selected</h2>;
  }

  return <OrderNow item={item} />;
}

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("foodhubCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("foodhubCart", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (item) => {
    const existingItem = cartItems.find(
      (cartItem) =>
        cartItem.id === item.id &&
        cartItem.restaurantId === item.restaurantId
    );

    if (existingItem) {
      setCartItems(
        cartItems.map((cartItem) =>
          cartItem === existingItem
            ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
            : cartItem
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }

    alert(`${item.name} added to cart!`);
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems(
      cartItems.filter(
        (item) => `${item.id}-${item.restaurantId}` !== itemId
      )
    );
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      setCartItems([]);
    }
  };

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header cartCount={cartItems.length} />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/restaurant/:restaurantId"
              element={<RestaurantDetail onAddToCart={handleAddToCart} />}
            />

            <Route path="/order" element={<OrderPage />} />

            <Route path="/add" element={<AddRestaurant />} />

            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cartItems}
                  onRemoveFromCart={handleRemoveFromCart}
                  onClearCart={handleClearCart}
                />
              }
            />
          </Routes>
        </main>

        <footer className="bg-dark text-white text-center py-4 mt-5">
          <p className="mb-0">&copy; 2026 FoodHub. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;