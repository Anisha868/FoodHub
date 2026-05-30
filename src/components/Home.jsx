import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/restaurants")
      .then((res) => {
        setRestaurants(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError("Failed to load restaurants");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="home">
        <div className="text-center py-5">
          <h3>Loading restaurants...</h3>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home">
        <div className="text-center py-5 text-danger">
          <h3>{error}</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      <div className="banner">
        <h1>🍽️ Welcome to FoodHub</h1>
        <p>Discover amazing restaurants and order your favorite food</p>
      </div>

      <div className="restaurants-grid">
        {restaurants.map((item) => {
          const imageUrl = item.image.startsWith('/') ? `http://localhost:5000${item.image}` : item.image;
          return (
            <div key={item.id} className="restaurant-card" onClick={() => navigate(`/restaurant/${item.id}`)}>
              <div className="restaurant-image">
                <img src={imageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {item.badge && (
                <div className="restaurant-badge">
                  {item.badge}
                </div>
              )}

              <div className="restaurant-info">
                <h2 className="restaurant-name">{item.name}</h2>
                <p className="restaurant-cuisine">{item.cuisine} Cuisine</p>
                <p className="restaurant-description">{item.description}</p>

                <div className="restaurant-details">
                  <div className="detail-item">
                    <span className="detail-label">⭐ Rating</span>
                    <span className="detail-value">{item.rating}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">⏰ Delivery</span>
                    <span className="detail-value">{item.deliveryTime}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">💳 Fee</span>
                    <span className="detail-value">{item.deliveryFee}</span>
                  </div>
                </div>

                <button 
                  className="btn btn-primary w-100 mt-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/restaurant/${item.id}`);
                  }}
                >
                  View Menu & Order
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}