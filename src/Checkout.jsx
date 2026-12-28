
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Checkout({ cart, placeOrder }) {
  const navigate = useNavigate()

  const [customer, setCustomer] = useState({
    name: '',
    mobile: '',
    address: '',
    payment: 'Cash on Delivery'
  })

  const [loading, setLoading] = useState(false)

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  )

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      alert('Your cart is empty!')
      navigate('/')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customer_name: customer.name,
          phone: customer.mobile,
          address: customer.address,
          total_amount: totalPrice
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Order failed')
      }

      alert(`Order Placed Successfully! Your Order ID is ${data.order_id} 😊`)

      placeOrder()
      navigate('/')

    } catch (error) {
      console.error('Order Error:', error)
      alert('Order failed! Please try again. ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="checkout-page">

      <h1>🛍️ Checkout</h1>
      <p>Complete your order details</p>

      <div className="checkout-layout">

        <form onSubmit={handleSubmit} className="checkout-form">

          <h2>📍 Delivery Information</h2>

          <label>Customer Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter 10 digit mobile number"
            value={customer.mobile}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a valid 10 digit mobile number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            placeholder="Enter your full delivery address"
            value={customer.address}
            onChange={handleChange}
            required
          />

          <label>Payment Method</label>
          <select
            name="payment"
            value={customer.payment}
            onChange={handleChange}
          >
            <option>Cash on Delivery</option>
          </select>

          <button
            type="submit"
            className="order-btn"
            disabled={cart.length === 0 || loading}
          >
            {loading ? 'Placing Order...' : `Confirm Order - ₹${totalPrice}`}
          </button>

        </form>

        <div className="order-summary">

          <h2>🛒 Order Summary</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            <>
              {cart.map(item => (
                <div className="summary-item" key={item.id}>

                  <img src={item.image} alt={item.name} />

                  <div className="summary-details">
                    <h3>{item.name}</h3>
                    <p>₹{item.price} × {item.quantity}</p>
                  </div>

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                </div>
              ))}

              <div className="summary-total">
                <p>Total Items <span>{totalItems}</span></p>
                <p>Delivery Charge <span>Free</span></p>
                <hr />
                <h3>
                  Total Amount
                  <span>₹{totalPrice}</span>
                </h3>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  )
}

export default Checkout
