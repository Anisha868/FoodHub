import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function RestaurantDetail({ onAddToCart }) {
  const { restaurantId } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);

  // GET RESTAURANT FROM BACKEND
  useEffect(() => {
    axios.get("http://localhost:5000/restaurants")
      .then(res => {
        const found = res.data.find(
          r => r.id === parseInt(restaurantId)
        );
        setRestaurant(found);
      });
  }, [restaurantId]);

  // GET MENU FROM DATABASE
  useEffect(() => {
    axios.get(`http://localhost:5000/restaurants/${restaurantId}/menu`)
      .then(res => setMenu(res.data));
  }, [restaurantId]);

  if (!restaurant) {
    return <h2 className="text-center py-5">Loading...</h2>;
  }

  const restaurantImageUrl = restaurant.image.startsWith('/') ? `http://localhost:5000${restaurant.image}` : restaurant.image;

  const handleAddToCart = (item) => {
    onAddToCart({
      ...item,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    });
  };

  return (
    <div className="pb-5">
      <div className="container py-4">

        <button className="btn btn-outline-secondary mb-4" onClick={() => navigate('/')}>
          ← Back
        </button>

        {/* RESTAURANT HEADER */}
        <div className="restaurant-header mb-5" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '2rem', borderRadius: '12px', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
          <div style={{ minWidth: '250px', height: '200px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
            <img src={restaurantImageUrl} alt={restaurant.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: '0.5rem 0' }}>{restaurant.name}</h1>
            <p style={{ fontSize: '1.1rem', margin: '0.5rem 0' }}>{restaurant.cuisine} Cuisine</p>
            <p style={{ margin: '0.5rem 0' }}>{restaurant.description}</p>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '2rem' }}>
              <div>
                <span style={{ opacity: 0.9 }}>⭐ Rating:</span>
                <strong style={{ fontSize: '1.2rem', marginLeft: '0.5rem' }}>{restaurant.rating}</strong>
              </div>
              <div>
                <span style={{ opacity: 0.9 }}>⏰ Delivery:</span>
                <strong style={{ marginLeft: '0.5rem' }}>{restaurant.deliveryTime}</strong>
              </div>
              <div>
                <span style={{ opacity: 0.9 }}>💲 Fee:</span>
                <strong style={{ marginLeft: '0.5rem' }}>{restaurant.deliveryFee}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* MENU FROM DATABASE */}
        <h2 className="mb-4" style={{ fontSize: '2rem', fontWeight: '600' }}>📋 Menu Items</h2>

        <div className="row g-4">
          {menu.length > 0 ? (
            menu.map((item) => {
              const menuImageUrl = item.image.startsWith('/') ? `http://localhost:5000${item.image}` : item.image;
              return (
              <div key={item.id} className="col-md-4">
                <div className="card h-100 shadow-sm" style={{ border: 'none', borderRadius: '12px', overflow: 'hidden' }}>
                  <div style={{ height: '200px', overflow: 'hidden', background: '#f0f0f0' }}>
                    <img src={menuImageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title" style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{item.name}</h5>
                    {item.badge && (
                      <span style={{ display: 'inline-block', background: '#ff6b6b', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.75rem', width: 'fit-content' }}>
                        {item.badge}
                      </span>
                    )}
                    <p className="card-text" style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem', flex: '1' }}>
                      {item.description}
                    </p>
                    <p style={{ fontSize: '1.25rem', fontWeight: '700', color: '#667eea', marginBottom: '1rem' }}>
                      ₹ {parseFloat(item.price).toFixed(2)}
                    </p>
                    <button className="btn btn-primary" onClick={() => handleAddToCart(item)} style={{ background: '#667eea', border: 'none', borderRadius: '8px', fontWeight: '600' }}>
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </div>
              );
            })
          ) : (
            <div className="col-12 text-center py-5">
              <p style={{ color: '#999', fontSize: '1.1rem' }}>Menu items loading...</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}