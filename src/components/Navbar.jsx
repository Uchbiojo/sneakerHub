import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar(){
  const { cart } = useCart()
  const count = cart.reduce((s,p) => s + p.qty, 0)
  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="text-xl font-bold text-[var(--brand)]">SneakerHub</Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/" end className={({isActive})=> isActive ? 'font-semibold' : ''}>Home</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive ? 'font-semibold' : ''}>About</NavLink>
          <NavLink to="/cart" className={({isActive})=> isActive ? 'font-semibold' : ''}>
            Cart {count > 0 && <span className="ml-2 bg-[var(--brand)] text-white text-sm px-2 py-0.5 rounded-full">{count}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
