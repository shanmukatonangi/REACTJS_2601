import React from 'react'

const Product = (props) => {
    // console.log(props)

    // props={productdetails: {name:"Mobile",price:10000}}
    // props={productdetails: {name:"TV",price:20000}}
  return (
    <div>
      <div style={{border:"1px solid black",width:"200px",height:"200px",margin:"20px"}}>
        <h1>{props.productdetails.name}</h1>
        <p>Price:{props.productdetails.price}</p>

       </div>
    </div>
  )
}

export default Product
