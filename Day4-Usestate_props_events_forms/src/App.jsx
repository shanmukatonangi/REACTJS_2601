import React, { useState } from 'react'
import Userinfo from './components/Userinfo'
import Productbox from './components/Productbox'

const App = () => {
  let username="Shanmukh"
  let products=[
    {
      name:"Mobile",
      price:10000
    },
    {
      name:"TV",
      price:20000
    }
  ]

  let [user,setUser]=useState("guest")

  function Hello(){
        //user="Shanmukh"
        setUser("Shanmukh")
        console.log("hello")
        console.log(user)
      }

      let [counter,setCounter]=useState(0)
      // let counter1=0

      function Plus(){
        //counter=counter+1
        setCounter(counter + 1)
        
        console.log(counter)

      }
function Minus(){
  setCounter(counter - 1)
}

  return (
    <div>

      <button onClick={Hello}>Click me</button>

      <h1>Hello {user}</h1>
     

      <Userinfo randominfo={username} />
      <Productbox products={products} />

      <button onClick={Plus}>+</button>
      <button onClick={Minus}>-</button>
      <h1>{counter}</h1>


      
    </div>
  )
}

export default App
