import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div style={{display:"flex",width:"800px",margin:"auto",justifyContent:"space-around"}}>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>

      <Link to="/services">Services</Link>
    </div>
  )
}

export default Navbar
