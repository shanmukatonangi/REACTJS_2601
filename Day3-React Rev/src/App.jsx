import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Product from './components/Product'

const App = () => {

  let user

  let intrested

  return (
    <div>


      <div className='Website'>
      <Navbar options="home services products" />


      { user ? (<p>hello {user},Welcome to our e-commerce website..</p>) : (<p>hello please login to our website for better experience</p> )}

     

      
      
      {/* <Product productname="Tv" price={5000} rating={4.5} />
      <Product productname="Laptop" price={10000} rating={4.8} /> */}

      {intrested=="Mobile"?<Product productname="Mobile" price={50000} rating={4.5} /> :(<Product productname="Headphones" price={2000} rating={4.2} />)}
      
      {/* <Product productname="Mobile" price={50000} rating={4.5} /> */}


      {user && <h1>cart box</h1>}
      <Hero />
      
      <Footer />
    </div>


    </div>
  )



// if(user){
//    return (
//     <div>
//       <Navbar options="home services products" />

      
      
//       <Product productname="Tv" price={5000} rating={4.5} />
//       <Product productname="Laptop" price={10000} rating={4.8} />
//       <Product productname="Headphones" price={2000} rating={4.2} />
//       <Product productname="Mobile" price={50000} rating={4.5} />
//       <Hero />
      
//       <Footer />
//     </div>
//   )
// }else {
//   return (
//     <h1>please login to see the products</h1>
//   )
// }

 
}

export default App
