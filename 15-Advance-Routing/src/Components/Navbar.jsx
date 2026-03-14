import React from 'react'

const Navbar = () => {
  return (
    <div className='flex py-8 bg-cyan-800 text-2xl font-bold px-6 justify-between'>
      <h1>Sudais Khan</h1>
      <div className='flex gap-13'>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>
    </div>
  )
}

export default Navbar
