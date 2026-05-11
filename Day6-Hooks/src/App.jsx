import React, { useEffect, useState } from 'react'

const App = () => {

  // let counter=0
let [counter,setCounter]=useState(0)
let [name,setName]=useState("shanmukh")
  //console.log("im rendering")
async function fetchdata(){
let data =await fetch("https://jsonplaceholder.typicode.com/users")
console.log(data)

}



useEffect(()=>{
  fetchdata()
},[])



function increment(){
  //counter=counter+1
  setCounter(counter+1)
  setName("SHanmuka praveen")
}

  return (
    <div>

      <button onClick={increment}>+</button>
      <h1>{counter}</h1>
      <h1>{name}</h1>

      <h1>Hello all</h1>
      <p>im s ptag</p>
      <a>some ranodm</a>
      <p>hello all</p>
      
    </div>
  )
}

export default App
