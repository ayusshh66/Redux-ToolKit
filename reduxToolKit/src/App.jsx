import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Header'
import Product from './Product'
import { clearItems } from './redux/Slice'
import { useDispatch } from 'react-redux'

function App() {
  const [count, setCount] = useState(0)
  const dispatch = useDispatch()

  return (
    <>
      <Header/>
      <button
                    onClick={() => dispatch(clearItems())}
                    className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
                  >
                    clear
      </button>

      <Product/>
    </>
  )
}

export default App
