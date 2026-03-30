import React from 'react'
import { useDispatch } from 'react-redux'
import { addItems,removeItems } from './redux/Slice'

function Product() {
  const dispatch = useDispatch()

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="max-w-5xl w-full bg-white rounded-2xl shadow-lg flex flex-col md:flex-row overflow-hidden">
          <div className="md:w-1/2 bg-gray-50 flex items-center justify-center p-6">
            <img
              src="https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?q=80&w=1200&auto=format&fit=crop"
              alt="Wireless Headphones"
              className="w-80 object-contain hover:scale-105 transition duration-300"
            />
          </div>

          <div className="md:w-1/2 p-8 ">
            <h1 className="text-3xl font-bold mb-3">Wireless Headphones</h1>

            <p className="text-xl text-red-500 font-semibold mb-4">$129.99</p>

            <p className="text-gray-600 leading-relaxed mb-6">
              Experience high-quality sound with these wireless headphones.
              Featuring noise cancellation, long-lasting battery life,
              and a sleek modern design for everyday use.
            </p>

            <div className='flex gap-4'>
              <button
              onClick={() => dispatch(addItems())}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Add to Cart
            </button>
            <button
              onClick={() => dispatch(removeItems())}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Remove From Cart
            </button>
            </div>

            
          </div>
        </div>
      </div>
    </>
  )
}

export default Product