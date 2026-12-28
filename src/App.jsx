
import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Cart from './Cart'
import Checkout from './Checkout'


function App() {
  const [cart, setCart] = useState([])

  const foods = [
    {
      id: 1,
      name: 'Pizza',
      price: 199,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
      description: 'Cheesy and delicious pizza'
    },
    {
      id: 2,
      name: 'Burger',
      price: 149,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
      description: 'Fresh and tasty burger'
    },
    {
      id: 3,
      name: 'Pasta',
      price: 179,
      image: '/images/Pasata.jpg',
      description: 'Creamy Italian pasta'
    },
    {
      id: 4,
      name: 'Sandwich',
      price: 99,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
      description: 'Fresh vegetable sandwich'
    },
    {
      id: 5,
      name: 'Biryani',
      price: 249,
      image: '/images/biryani.jpg',
      description: 'Delicious spicy biryani'
    },
    {
      id: 6,
      name: 'French Fries',
      price: 119,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600',
      description: 'Crispy golden fries'
    },
    {
      id: 7,
      name: 'Momos',
      price: 150,
      image: '/images/Pasata.jpg',
      description: 'Crispy golden fries'
    }

  ]

  const addToCart = (food) => {
    setCart(oldCart => {
      const existing = oldCart.find(item => item.id === food.id)

      if (existing) {
        return oldCart.map(item =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...oldCart, { ...food, quantity: 1 }]
    })
    alert(food.name + ' added to cart!')
  }

  const removeFromCart = (id) => {
    setCart(oldCart => oldCart.filter(item => item.id !== id))
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  )

  const placeOrder = () => {
    setCart([])
  }

  const updateQuantity = (id, change) => {
    setCart(oldCart =>
      oldCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  return (
    <BrowserRouter>
      <div className="app">

        {/* Navbar */}
        <nav className="navbar">
          <h2>🍔 Foodie</h2>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/">Menu</Link>
            <Link to="/#about">About</Link>
            <Link to="/cart">🛒 Cart ({totalItems})</Link>
          </div>
        </nav>

        {/* Pages */}
        <Routes>

          <Route
            path="/"
            element={
              <>
                <section className="hero" id="home">
                  <div className="hero-content">
                    <h1>
                      Delicious Food
                      <br />
                      Delivered To Your Door
                    </h1>

                    <p>
                      Order your favourite food from the best restaurants
                      and enjoy fresh meals at your home.
                    </p>

                    <a href="#menu">
                      <button className="order-btn">
                        Order Now
                      </button>
                    </a>
                  </div>

                  <div className="hero-image">
                    <img
                      src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
                      alt="Delicious Pizza"
                    />
                  </div>
                </section>

                <section className="menu" id="menu">
                  <h2>Popular Foods</h2>
                  <p>Choose your favourite food</p>

                  <div className="food-container">
                    {foods.map(food => (
                      <div className="food-card" key={food.id}>
                        <img
                          src={food.image}
                          alt={food.name}
                          className="food-photo"
                        />

                        <h3>{food.name}</h3>
                        <p>{food.description}</p>
                        <h3>₹{food.price}</h3>

                        <button onClick={() => addToCart(food)}>
                          Add to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <footer id="about">
                  <h3>🍔 Foodie</h3>
                  <p>Fresh Food | Fast Delivery | Best Quality</p>
                  <p>© 2026 Foodie. All Rights Reserved.</p>
                </footer>
              </>
            }
          />

         
<Route
  path="/cart"
  element={
    <Cart
      cart={cart}
      removeFromCart={removeFromCart}
      updateQuantity={updateQuantity}
      placeOrder={placeOrder}
    />
  }
/>

          <Route
  path="/checkout"
  element={
    <Checkout
      cart={cart}
      placeOrder={placeOrder}
    />
  }
/>

        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
