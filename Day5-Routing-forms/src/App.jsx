import React from 'react'
import Home from './pages/Home'
import Products from './pages/Products'
import Services from './pages/Services'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>

      <Routes>
        {/* path="/" localhost:5173/= localhost:5173 */}
        <Route path="/" element={<Home />} />
        {/* localhost:5173/products */}
        <Route path="/products" element={<Products />} />
        {/* localhost:5173/services */}
        <Route path="/services" element={<Services />} />

        <Route />
      </Routes>
      {/* <Home /> */}
      {/* <Products /> */}
      {/* <Services /> */}
    </div>
  )
}

export default App
