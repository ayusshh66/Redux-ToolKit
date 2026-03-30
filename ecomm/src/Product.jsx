import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
// import { addItems,removeItems } from './redux/Slice'
import { useEffect } from 'react'
import { fetchProduct } from './productSlice'
import { addItems, removeItems } from './redux/Slice'


function Product() {


  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchProduct())
  },[]) 

  const productSelector = useSelector((state) => state.Products.items)

  return (
    <>
      <div className=''>
        {
          productSelector.length && productSelector.map((item) => (
            <div className='inline-block w-[250px] align-top mx-4 my-6 '>
              <div className='card flex flex-col justify-center items-center'>
                <img src={item.thumbnail} />
                <div className="title">{item.title}</div>
                <div className="content">{item.description}</div>
                <div className='flex gap-4'>
                  <button  onClick={() => dispatch(addItems())}  className='flex justify-center items-center px-4 py-2 rounded-lg bg-neutral-600 hover:bg-neutral-900 text-white'>Add To Cart</button>
                <button  onClick={() => dispatch(removeItems())}  className='flex justify-center items-center px-4 py-2 rounded-lg bg-neutral-600 hover:bg-neutral-900 text-white'>remove</button>
                </div>
                
              </div>



            </div>
          ))

        }

      </div>
    </>
  )
}

export default Product