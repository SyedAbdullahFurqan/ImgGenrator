import React from 'react'
import react from "../assets/react.svg"
export  const Price = () => {
  return (
    <> 

     
<div className="grid place-content-center w-full h-screen">
<h1 className=' m-auto text-center text-3xl uppercase flex'>Chosse our plan</h1>
  <div className="text-center flex mt-8">
   

    <div className="p-6 shadow-lg rounded-xl">
      <img src={react} alt="plan" className="mx-auto mb-4 w-20 h-20" />
      <p className="mb-2">Best for personal use</p>
      <span className="block mb-2 text-lg font-semibold">
        $10  /<span className="text-gray-500 text-sm">100 credits</span>
      </span>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
        Purchase
      </button>
    </div>


      <div className="p-6 shadow-lg rounded-xl">
      <img src={react} alt="plan" className="mx-auto mb-4 w-20 h-20" />
      <p className="mb-2">Best for personal use</p>
      <span className="block mb-2 text-lg font-semibold">
        $15 <span className="text-gray-500 text-sm">150 credits</span>
      </span>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
        Purchase
      </button>
    </div>

      <div className="p-6 shadow-lg rounded-xl">
      <img src={react} alt="plan" className="mx-auto mb-4 w-20 h-20" />
      <p className="mb-2">Best for personal use</p>
      <span className="block mb-2 text-lg font-semibold">
        $30 <span className="text-gray-500 text-sm">300 credits</span>
      </span>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
        Purchase
      </button>
    </div>
  </div>
</div>
    </>
  )
}


