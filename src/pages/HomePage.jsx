import React from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

export default function HomePage(){
  return (
    <div>
      <section className="mb-6">
        <div className="bg-white p-6 rounded-lg flex flex-col md:flex-row items-center gap-6">
          <div>
            <h1 className="text-2xl font-bold">Fresh kicks. Fast delivery.</h1>
            <p className="text-gray-600 mt-2">Browse our curated sneaker selection — responsive, clean and simple.</p>
          </div>
          <img src="/src/assets/airflex.jpg" alt="sneakers hero" className="w-full md:w-1/2 rounded" />
        </div>
      </section>

      <h2 className="text-lg font-semibold mb-3">Popular picks</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
