
import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../features/cartSlice'
import { useNavigate, Link } from 'react-router-dom'

function Payment() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cart = useSelector((state) => state.cart.items)

  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')
  const [customerName, setCustomerName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')

  // Subtotal
  const subtotal = cart.reduce((total, item) => {
    return total + (Number(item.price) || 0)
  }, 0)

  // 50% discount for every 3rd item
  const discount = cart.reduce((total, item, index) => {
    const price = Number(item.price) || 0

    if ((index + 1) % 3 === 0) {
      return total + price * 0.5
    }

    return total
  }, 0)

  const total = subtotal - discount

  const handlePayment = (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }

    if (!customerName || !email || !address) {
      alert('Please fill all customer details.')
      return
    }

    const order = {
      customerName,
      email,
      address,
      paymentMethod,
      products: cart,
      subtotal,
      discount,
      total,
      orderDate: new Date().toLocaleString(),
    }

    console.log('Order Details:', order)

    alert('Order placed successfully!')

    dispatch(clearCart())
    navigate('/')
  }

  return (
    <div className="container">

      <h1>Clothes Shop - Payment Details</h1>

      <Link to="/">
        <button type="button">Back to Shopping</button>
      </Link>

      <h2>Customer Information</h2>

      <form onSubmit={handlePayment}>

        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <h2>Order Summary</h2>

        {cart.map((item, index) => {
          const price = Number(item.price) || 0
          const hasDiscount = (index + 1) % 3 === 0
          const itemDiscount = hasDiscount ? price * 0.5 : 0

          return (
            <div className="cart-item" key={`${item.id}-${index}`}>
              <h3>{item.name}</h3>

              <p>Price: Rs. {price.toLocaleString()}</p>

              {hasDiscount && (
                <p className="discount">
                  Discount: - Rs. {itemDiscount.toLocaleString()}
                </p>
              )}

              <p>
                Item Total: Rs. {(price - itemDiscount).toLocaleString()}
              </p>
            </div>
          )
        })}

        <div className="summary">

          <p>Subtotal: Rs. {subtotal.toLocaleString()}</p>

          <p className="discount">
            Discount: - Rs. {discount.toLocaleString()}
          </p>

          <h2>Total: Rs. {total.toLocaleString()}</h2>

        </div>

        <h2>Select Payment Method</h2>

        <label>
          <input
            type="radio"
            name="payment"
            value="Cash on Delivery"
            checked={paymentMethod === 'Cash on Delivery'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Cash on Delivery
        </label>

        <br />

        <label>
          <input
            type="radio"
            name="payment"
            value="Card Payment"
            checked={paymentMethod === 'Card Payment'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Card Payment
        </label>

        <br /><br />

        <button type="submit">
          Place Order
        </button>

      </form>

    </div>
  )
}

export default Payment
