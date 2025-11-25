import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Products from './Products'

const Main = () => {
  return (
    <div style={{backgroundColor:"lightgray",width:"600px",height:"300px"}}>
      {/* <h1>This is main component</h1> */}
      <Link to="/" className='navbar'>Main</Link>
      <Link to="/home" className='navbar'>Home</Link>
      <Link to="/about" className='navbar'>About</Link>
      <Link to="/product" className='navbar'>Products</Link>
      <Link to="/allproducts" className='navbar'>All Products</Link>
      <Link to="/cart" className='navbar'>Cart</Link>
      <Outlet></Outlet>
    </div>
  )
}

export default Main
