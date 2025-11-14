
// Preimitive
//7 types => String, Number , BigInt, Boolean, null, undefined, Symbol

// let value = 12
// let value2 = -44
// let value3 = 2.5

// let bigNumber = 53671354732458916n
// console.log(typeof(bigNumber)) // bigint

// let text = "Hitesh"
// let text2 = 'hitesh Choudhary'

// let boolNumber = true / false

// let emptyValue = null
// console.log( typeof emptyValue) // object

// let notEnter 
// let notEnter2 = undefined
// console.log(notEnter)  // undefined
// console.log( notEnter2) // undefined

// let id = Symbol('234')
// // console.log(id)
// // console.log(typeof id)
// let id2 = Symbol('234')
// console.log(id === id2) c// false

//******* Non-premitiove / reference type */

// Arrry  => Object

// let myArr = ["hitesh", 23, true]
// // console.log( typeof myArr) // object




// // Object => object

// let myObj = {
//   name: 'Hitesh',
//   age: 23,
//   isLoggedin: false

// }

//  console.log(myObj)
//  console.log(typeof myObj) // Object



//  let myfun = function () {
//       console.log("hello buddy")
//       }
//       // myfun =>reference
//      // myfun() => call

//      console.log(myfun) //[Function: myfun] => function reference
//      console.log(myfun()) // function call

//     console.log(typeof myfun) // function -> function object


// Memory and thredes

//********* */ stack -> premitive datatypes => call value

//  let myname = "Hitesh"
//  let newName = myname

// //  console.log(myname) // hitesh
// //  console.log(newName)   //hitesh

//   newName = "rajesh"

// console.log(myname) // hitesh
//  console.log(newName)  // rajesh


//***** Heap -> reference type -> call by reference

let heapObj = {
  name: "Rahul",
  isLoogedIn: true
}

let newheap = heapObj

// console.log(heapObj)
// console.log(newheap)

 newheap.name = "kunal"

 console.log(heapObj)
console.log(newheap)




















