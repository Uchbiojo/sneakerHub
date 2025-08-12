import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-white mt-8">
      <div className="container py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} SneakerHub · Built with React + Tailwind
      </div>
    </footer>
  )
}
