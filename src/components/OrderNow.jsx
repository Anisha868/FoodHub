import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function OrderNow({ item }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!item) {
    return (
      <div className="container py-5 text-center">
        <h2>No item selected</h2>
      </div>
    );
  }

  const handleOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    const orderData = {
      name,
      phone,
      address,
      quantity,
      restaurant_name: item.name,
      item_name: item.name,
      item_price: item.price,
      total_price: item.price * quantity,
    };

    try {
      await axios.post("http://localhost:5000/orders", orderData);
      alert(`✅ Order placed successfully!\n\nTotal: ₹${(parseFloat(item.price) * quantity).toFixed(2)}`);
      setName("");
      setPhone("");
      setAddress("");
      setQuantity(1);
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("❌ Error placing order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <button className="btn btn-outline-secondary mb-4" onClick={() => navigate('/')}>
        ← Back to Home
      </button>

      <div style={{
        maxWidth: '500px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '12px',
        padding: '2rem',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
      }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>📦 Complete Your Order</h2>

        {/* Order Summary */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '10px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{item.image}</div>
          <h4 style={{ margin: '0.5rem 0' }}>{item.name}</h4>
          <p style={{ margin: '0.5rem 0', opacity: 0.9 }}>{item.description}</p>
          <p style={{ fontSize: '1.5rem', fontWeight: '700', margin: '1rem 0' }}>₹ {parseFloat(item.price).toFixed(2)}</p>
        </div>

        <form onSubmit={handleOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Name Input */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>👤 Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-control"
              style={{ borderRadius: '8px', padding: '0.75rem' }}
            />
          </div>

          {/* Phone Input */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>📱 Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="form-control"
              style={{ borderRadius: '8px', padding: '0.75rem' }}
            />
          </div>

          {/* Address Input */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>📍 Delivery Address</label>
            <textarea
              placeholder="Enter your complete delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="form-control"
              rows="3"
              style={{ borderRadius: '8px', padding: '0.75rem', resize: 'none' }}
            />
          </div>

          {/* Quantity Input */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>📦 Quantity</label>
            <input
              type="number"
              min="1"
              max="100"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="form-control"
              style={{ borderRadius: '8px', padding: '0.75rem' }}
            />
          </div>

          {/* Order Total */}
          <div style={{
            background: '#f8f9fa',
            padding: '1rem',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '1rem',
            fontWeight: '600',
            color: '#333',
            marginBottom: '0.5rem'
          }}>
            <span>Order Total:</span>
            <span style={{ color: '#667eea', fontSize: '1.25rem' }}>₹ {(parseFloat(item.price) * quantity).toFixed(2)}</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-lg btn-primary"
            style={{
              borderRadius: '8px',
              fontWeight: '600',
              padding: '0.75rem 1.5rem',
              marginTop: '1rem',
              background: loading ? '#ccc' : '#667eea',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Processing...' : '✅ Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}