import React from 'react'

const Navbar = (options) => {
    console.log(options)
    //options={options: 'home services products'}
  return (
    <div>
        <h1>this is a nav bar from components folder {options.options}</h1>
      
    </div>
  )
}

export default Navbar
