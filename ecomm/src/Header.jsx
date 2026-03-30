import React from 'react'
import AddToCart from './AddToCart'

function Header() {
  return (
    <header className="bg-blue-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">MyShop</h1>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-gray-300">Home</a>
          <a href="#" className="hover:text-gray-300">Products</a>
          <a href="#" className="hover:text-gray-300">About</a>
          <a href="#" className="hover:text-gray-300">Contact</a>
        </nav>

        <AddToCart />
      </div>
    </header>
  )
}

export default Header