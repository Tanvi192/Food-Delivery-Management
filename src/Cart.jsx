
import { useNavigate } from 'react-router-dom'

function Cart({ cart, removeFromCart, updateQuantity }) {
  const navigate = useNavigate()

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  )

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>🛒 My Shopping Cart</h1>
        <p>Review your delicious food items</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Your Cart is Empty!</h2>
          <p>Looks like you haven't added anything yet.</p>
          <button onClick={() => navigate('/')}>
            Explore Menu
          </button>
        </div>
      ) : (

        <div className="cart-layout">

          {/* Cart Items */}

          <div className="cart-products">

            <h2>Cart Items ({totalItems})</h2>

            {cart.map(item => (

              <div className="cart-product" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-product-image"
                />

                <div className="cart-product-info">
                  <h3>{item.name}</h3>

                  <p className="cart-price">
                    ₹{item.price} / item
                  </p>

                  <div className="quantity-control">

                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>

                  </div>
                </div>

                <div className="cart-product-right">
                  <h3>₹{item.price * item.quantity}</h3>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑 Remove
                  </button>
                </div>

              </div>

            ))}

            <button
              className="continue-btn"
              onClick={() => navigate('/')}
            >
              ← Continue Shopping
            </button>

          </div>

          {/* Price Summary */}

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Charge</span>
              <span className="free-text">FREE</span>
            </div>

            <hr />

            <div className="cart-total">
              <h3>Total Amount</h3>
              <h3>₹{totalPrice}</h3>
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout →
            </button>

            <p className="secure-text">
              🔒 Safe and Secure Checkout
            </p>

          </div>

        </div>
      )}

    </div>
  )
}

export default Cart
