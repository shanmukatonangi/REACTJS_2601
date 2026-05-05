import React from 'react'

const Product = (shanmukh) => {

// console.log(shanmukh)
// shanmukh={
//     productname:"Tv",
//     price:5000,
//     rating:4.5
// }
// shanmukh={
//     productname:"Laptop",
//     price:10000,
//     rating:4.8
// }
// shanmukh={
//     productname:"Headphones",
//     price:2000,
//     rating:4.2
// }
// let productname="Mobile"
// let price=50000
// let rating=4.5



  return (
    <div>
      <h1>Product name:{shanmukh.productname}</h1>
        <h1>Price:{shanmukh.price}</h1>
            <h1>Rating:{shanmukh.rating}</h1>
    </div>
  )
}

export default Product
