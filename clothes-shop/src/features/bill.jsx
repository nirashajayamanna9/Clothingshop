
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Bill() {
  const location = useLocation()
  const navigate = useNavigate()

  const order = location.state?.order

  if (!order) {
    return (
      <div className="container">
        <h2>No Bill Available</h2>
        <button onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    )
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="container">
      <div className="bill">

        <h1>Clothes Shop</h1>
        <h2>Payment Invoice</h2>

        <hr />

        <p><strong>Order ID:</strong> {order.orderId}</p>
        <p><strong>Customer:</strong> {order.customerName}</p>
        <p><strong>Email:</strong> {order.email}</p>
        <p><strong>Address:</strong> {order.address}</p>
        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
        <p><strong>Order Date:</strong> {order.orderDate}</p>

        <hr />

        <h3>Purchased Products</h3>

        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Product</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {order.products.map((item, index) => {
              const price = Number(item.price) || 0
              const discount =
                (index + 1) % 3 === 0 ? price * 0.5 : 0

              return (
                <tr key={`${item.id}-${index}`}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>Rs. {price.toLocaleString()}</td>
                  <td>Rs. {discount.toLocaleString()}</td>
                  <td>
                    Rs. {(price - discount).toLocaleString()}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <hr />

        <div className="summary">
          <p>
            Subtotal: Rs. {order.subtotal.toLocaleString()}
          </p>

          <p className="discount">
            Discount: - Rs. {order.discount.toLocaleString()}
          </p>

          <h2>
            Grand Total: Rs. {order.total.toLocaleString()}
          </h2>
        </div>

        <hr />

        <h3>Thank You For Shopping!</h3>
        <p>Visit Again - Clothes Shop</p>

        <button onClick={handlePrint}>
          Print Bill
        </button>

        <button onClick={() => navigate('/')}>
          Back to Home
        </button>

      </div>
    </div>
  )
}

export default Bill
