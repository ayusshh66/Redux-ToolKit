import React from 'react'
import { useSelector } from 'react-redux'

function AddToCart() {
  const selector = useSelector((state) => state.cart.value)

  return (
    <>
      <div className="relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 cursor-pointer"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 7h13M16 20a1 1 0 11-2 0 1 1 0 012 0zM8 20a1 1 0 11-2 0 1 1 0 012 0z"
          />
        </svg>

        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
          {selector}
        </span>
      </div>
    </>
  )
}

export default AddToCart