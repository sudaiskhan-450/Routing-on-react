import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='py-8 bg-cyan-800 text-4xl font-bold  className="bg-black text-white flex justify-between items-center px-6 py-4" '>
 <h1 className="relative text-3xl font-bold cursor-pointer group">
  <span className="bg-linear-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent transition-all duration-500 group-hover:brightness-125">
    Sudais Khan
  </span>


  <span className="absolute left-0 -bottom-1 w-0 h-2 bg-linear-to-r from-blue-400 via-purple-500 to-pink-500 transition-all duration-500 group-hover:w-full"></span>
</h1>


      <div className='flex gap-13'>
        <Link className='text-2xl font-medium active:scale-90 hover:bg-gray-800 rounded-2xl w-20 hover:w-32 transition-all duration-300 bg-gray-800 text-white text-center '  to="/">Home</Link>
        <Link className='text-2xl font-medium active:scale-90 hover:bg-gray-800 rounded-2xl w-20 hover:w-32 transition-all duration-300 bg-gray-800 text-white text-center ' to="/about">About</Link>
        <Link className='text-2xl font-medium active:scale-90 hover:bg-gray-800 rounded-2xl w-30 hover:w-36 transition-all duration-300 bg-gray-800 text-white text-center ' to="/courses">Courses</Link>
        <Link className='text-2xl font-medium active:scale-90 hover:bg-gray-800 rounded-2xl w-30 hover:w-36 transition-all duration-300 bg-gray-800 text-white text-center ' to="/product">Product</Link>
      </div>
    </div>
  )
}

export default Navbar
