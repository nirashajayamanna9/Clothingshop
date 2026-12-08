import {
  
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  addToCart,
  removeFromCart,
  clearCart,
} from './features/cartSlice'
import { useGetProductsQuery } from './features/productApi'
import './index.css'
import Login from './component/login'
import Register from './component/register'
import Payment from './features/payment'
import Bill from './features/bill'
import { useState } from 'react'

function App() {
  const dispatch = useDispatch()
  const [searchTerm, setSearchTerm] = useState("");
  const cart = useSelector((state) => state.cart.items)
  const navigate = useNavigate();

  const {
    data: products = [],
    isLoading,
    error,
  } = useGetProductsQuery()

  // Calculate subtotal
  const subtotal = cart.reduce((total, item) => {
    return total + (Number(item.price) || 0)
  }, 0)

  
  const discount = cart.reduce((total, item, index) => {
    const price = Number(item.price) || 0

    if ((index + 1) % 3 === 0) {
      return total + price * 0.5
    }

    return total
  }, 0)

  // Final total
  const total = subtotal - discount

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleClearCart = () => {
    dispatch(clearCart())
  }

  return (
    
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/bill" element={<Bill />} />

        <Route path="/" element={
    <div className="container">

      <h1>Clothes Shop - Main Branch</h1>


      <Link to="/login">
        <button>Login</button>
      </Link>

      <p className="offer">
        Buy 2 Clothes, Get 50% OF on the 3rd Item!
      </p>

      <h2>Available Clothes</h2>

      <input
        type="text"
        placeholder="Search clothes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {isLoading && <p>Loading products...</p>}

      {error && <p>Unable to load products.</p>}

      <div className="products">
        {filteredProducts.map((item) => (
          <div className="product" key={item.id}>
            <h3>{item.name}</h3>

            <p>
              Price: Rs. {(Number(item.price) || 0).toLocaleString()}
            </p>

            <button onClick={() => dispatch(addToCart(item))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
        {!isLoading && !error && filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}
      <h2>Shopping Cart ({cart.length} items)</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item, index) => {
        const price = Number(item.price) || 0
        const hasDiscount = (index + 1) % 3 === 0
        const itemDiscount = hasDiscount ? price * 0.5 : 0

        return (
          <div
            className="cart-item"
            key={`${item.id}-${index}`}
          >
            <div>
              <strong>
                {index + 1}. {item.name}
              </strong>

              <p>
                Price: Rs. {price.toLocaleString()}
              </p>

              {hasDiscount && (
                <>
                  <p className="discount">
                    50% OFF: - Rs. {itemDiscount.toLocaleString()}
                  </p>

                  <p>
                    Item total: Rs. {(price - itemDiscount).toLocaleString()}
                  </p>
                </>
              )}
            </div>

            <button
              className="remove"
              onClick={() => dispatch(removeFromCart(index))}
            >
              Remove
            </button>
          </div>
        )
      })}

      <div className="summary">
        <p>
          Subtotal: Rs. {subtotal.toLocaleString()}
        </p>

        <p className="discount">
          Automatic Discount: - Rs. {discount.toLocaleString()}
        </p>

        <h2>
          Total: Rs. {total.toLocaleString()}
        </h2>
        <button onClick={() => navigate('/payment')}>
          Proceed to Payment
        </button>
        <button onClick={handleClearCart}>
          Clear Cart
        </button>
      </div>
    </div>
       } />

      </Routes>
    

  )
}

export default App
