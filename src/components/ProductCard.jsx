import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({product}){
  return (
    <article className="card p-3">
      <Link to={`/product/${product.id}`} className="block">
        <img src={product.image} alt={product.name} className="w-full h-44 object-cover rounded" />
      </Link>
      <div className="mt-3">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <div className="mt-2 flex items-center justify-between">
          <div className="font-bold">₦{product.price.toFixed(2)}</div>
          <Link to={`/product/${product.id}`} className="text-sm text-[var(--brand)]">View</Link>
        </div>
      </div>
    </article>
  )
}
