import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CheckoutPage(){
  const { cart, total, clearCart } = useCart()
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [card, setCard] = useState('')
  const navigate = useNavigate()

  const handlePlace = e => {
    e.preventDefault()
    // demo: pretend to process payment
    alert(`Thanks ${name}! Order placed for ₦${total.toFixed(2)} (demo).`)
    clearCart()
    navigate('/')
  }

  if (cart.length === 0) return <div className="bg-white p-6 rounded">Your cart is empty. <div className="mt-3"><a href='/'>Shop</a></div></div>

  return (
    <div className="bg-white p-6 rounded max-w-2xl">
      <h2 className="text-xl font-semibold">Checkout (demo)</h2>
      <form onSubmit={handlePlace} className="mt-4 space-y-3">
        <div>
          <label className="block text-sm">Full name</label>
          <input required value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Address</label>
          <input required value={address} onChange={e=>setAddress(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Card number (demo)</label>
          <input required value={card} onChange={e=>setCard(e.target.value)} className="w-full p-2 border rounded" />
        </div>

        <div className="mt-4">
          <div>Total: <strong>₦{total.toFixed(2)}</strong></div>
          <button type="submit" className="btn btn-primary mt-3">Place order (demo)</button>
        </div>
      </form>
    </div>
  )
}
