// function Hello(){
//     console.log("hello")
// }

// Hello()


async function Datafrombackend(){

let data =await fetch("https://jsonplaceholder.typicode.com/users")
// let name="shanmukh"
//2seconds
console.log(data)

}

Datafrombackend()