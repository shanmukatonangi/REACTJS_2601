import React, { useReducer } from 'react'


//state=count=0
//action={type:"increment"}
function reducer(state,action){
  if(action.type==="increment"){
    console.log("clicked on +")
    return state+1
  }
  if(action.type==="decrement"){
    console.log("clicked on -")
    return state-1
  }
  if(action.type==="reset"){
    console.log("clicked on reset")
    return 0
  }
}

const App = () => {

  let [count,dispatch]=useReducer(reducer,0)

 

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={()=>dispatch({type:"increment"})}>+</button>
      <button onClick={()=>dispatch({type:"decrement"})}>-</button>
      <button onClick={()=>dispatch({type:"reset"})}>reset</button>
      
    </div>
  )
}

export default App










// const App = () => {
//   const [counter,setCounter]=useState(0)



  
//   return (
//     <div>

//       <button onClick={()=>setCounter(counter+1)}>+</button>
//       <h1>{counter}</h1>
//       <button onClick={()=>setCounter(counter-1)}>-</button>

//       <button onClick={()=>setCounter(0)}>reset</button>


      
      
//     </div>
//   )
// }

// export default App





































// import React, { useMemo, useState } from 'react'

// const App = () => {
//   const [count,setCount]=useState(0)
//   const [dark,setDark]=useState(false)



//   const Double=useMemo(()=>{
//   console.log("double")
//   return count*2

// },[count])



//   return (
//     <div>

//       <button onClick={()=>setCount(count+1)}>+</button>
//       <h1>{count}</h1>

//       <h1>{Double}</h1>

//       <button onClick={()=>setDark(!dark)}>toggle</button>
//       <h1 style={{color:dark?"white":"black",background:dark?"black":"white"}}>hello</h1>

      
//     </div>
//   )
// }

// export default App

































// import React, { useState } from 'react'

// const App = () => {
//   const [counter,setCounter]=useState(0)



//   function Greet(){
//     console.log("hello")
//     return "hello"
//   }

//   return (
//     <div>

//       <button onClick={()=>setCounter(counter+1)}>+</button>
//       <h1>{counter}</h1>


//       <h1>{Greet()}</h1>
      
//     </div>
//   )
// }

// export default App






























// import React, { useEffect, useState } from 'react'

// const App = () => {

//   // let counter=0
// let [counter,setCounter]=useState(0)
// let [name,setName]=useState("shanmukh")
//   //console.log("im rendering")
// async function fetchdata(){
// let data =await fetch("https://jsonplaceholder.typicode.com/users")
// console.log(data)

// }



// useEffect(()=>{
//   fetchdata()
// },[])



// function increment(){
//   //counter=counter+1
//   setCounter(counter+1)
//   setName("SHanmuka praveen")
// }

//   return (
//     <div>

//       <button onClick={increment}>+</button>
//       <h1>{counter}</h1>
//       <h1>{name}</h1>

//       <h1>Hello all</h1>
//       <p>im s ptag</p>
//       <a>some ranodm</a>
//       <p>hello all</p>
      
//     </div>
//   )
// }

// export default App
