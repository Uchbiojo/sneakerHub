import React, {useState} from 'react'
import { useParams, Link } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductPage(){
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)

  if (!product) return <div className="container"><h2>Not found</h2><p><Link to='/'>Back</Link></p></div>

  return (
    <div className="bg-white p-6 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <img src={product.image} alt={product.name} className="w-full rounded" />
        <div>
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <p className="text-gray-500">{product.brand} · Rating: {product.rating}</p>
          <div className="text-2xl font-extrabold mt-3">₦{product.price.toFixed(2)}</div>
          <p className="mt-4">{product.description}</p>

          <div className="mt-4 flex items-center gap-3">
            <input type="number" min="1" value={qty} onChange={e=>setQty(Number(e.target.value))}
              className="w-20 p-2 border rounded" />
            <button onClick={() => { addToCart(product, qty); alert('Added to cart') }} className="btn btn-primary">Add to cart</button>
            <Link to="/cart" className="ml-2 underline">Go to cart</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
