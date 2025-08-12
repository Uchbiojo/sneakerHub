import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartPage(){
  const { cart, updateQty, removeFromCart, clearCart, total } = useCart()
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your cart</h2>
      {cart.length === 0 ? (
        <div className="bg-white p-6 rounded">
          <p>Your cart is empty.</p>
          <p className="mt-3"><Link to="/">Continue shopping</Link></p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div className="flex items-center gap-4 bg-white p-3 rounded" key={item.id}>
                <img src={item.image} className="w-28 h-20 object-cover rounded" alt={item.name} />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-500">₦{item.price.toFixed(2)} each</p>
                  <div className="mt-2">
                    <input type="number" min="1" value={item.qty} onChange={e => updateQty(item.id, Number(e.target.value))}
                      className="w-20 p-1 border rounded" />
                    <button onClick={() => removeFromCart(item.id)} className="ml-3 text-sm text-red-600">Remove</button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">₦{(item.price * item.qty).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>

          <aside className="bg-white p-4 rounded">
            <h3 className="font-semibold">Summary</h3>
            <p className="mt-2">Total: <strong>₦{total.toFixed(2)}</strong></p>
            <div className="mt-4 flex gap-2">
              <button onClick={clearCart} className="btn">Clear</button>
              <Link to="/checkout" className="btn btn-primary">Checkout</Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
