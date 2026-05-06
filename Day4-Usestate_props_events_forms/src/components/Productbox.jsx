import React from 'react'
import Product from './Product'

const Productbox = (props) => {
    // console.log(props)

    // props={
    //     products:[{name:"Mobile",price:10000},{name:"TV",price:20000}]
    // }
  return (
    <div>
       

        <Product productdetails={props.products[0]} />
        <Product productdetails={props.products[1]} />

    </div>
  )
}

export default Productbox
