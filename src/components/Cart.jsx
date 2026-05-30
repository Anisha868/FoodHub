import { useNavigate } from 'react-router-dom';

export default function Cart({ cartItems, onRemoveFromCart, onClearCart }) {
  const navigate = useNavigate();

  const groupedByRestaurant = cartItems.reduce((acc, item) => {
    const restaurantId = item.restaurantId;
    if (!acc[restaurantId]) {
      acc[restaurantId] = {
        restaurantName: item.restaurantName,
        items: [],
      };
    }
    acc[restaurantId].items.push(item);
    return acc;
  }, {});

  const subtotal = cartItems.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
  const deliveryFee = cartItems.length > 0 ? 2.99 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + deliveryFee + tax;

  if (cartItems.length === 0) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <h2 className="mb-3">Your cart is empty 🛒</h2>
          <p className="text-muted mb-4">Add some delicious food to get started!</p>
          <button onClick={() => navigate('/')} className="btn btn-primary btn-lg">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">Shopping Cart</h1>

      <div className="row g-4">
        <div className="col-lg-8">
          {Object.entries(groupedByRestaurant).map(
            ([restaurantId, restaurantData]) => (
              <div key={restaurantId} className="card mb-4">
                <div className="card-header bg-light">
                  <h5 className="mb-0">{restaurantData.restaurantName}</h5>
                </div>
                <div className="card-body">
                  {restaurantData.items.map((item) => (
                    <div key={`${item.id}-${item.restaurantId}`} className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className="fs-4">{item.image}</div>
                        <div>
                          <h6 className="mb-1">{item.name}</h6>
                          <p className="text-muted small mb-0">{item.description}</p>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="fw-bold mb-2">${parseFloat(item.price).toFixed(2)}</div>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() =>
                            onRemoveFromCart(`${item.id}-${item.restaurantId}`)
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        <div className="col-lg-4">
          <div className="card sticky-top">
            <div className="card-body">
              <h5 className="card-title mb-4">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Delivery Fee:</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3 pb-3 border-bottom">
                <span>Tax (10%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="btn btn-success w-100 mb-2">Proceed to Checkout</button>
              <button className="btn btn-outline-danger w-100 mb-2" onClick={onClearCart}>
                Clear Cart
              </button>
              <button
                className="btn btn-outline-primary w-100"
                onClick={() => navigate('/')}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
