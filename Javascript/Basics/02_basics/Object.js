//Object
// literlal declaration-> No singleton -> create multiple instances
//Constructor declartion -> singleton -> create only one object of own type -< syntax Object.create
//value store in key : value like pattern key -> var_name and values -> data in that variable

/***** object Literals */


const obj = {} //empty object 
// console.log(obj)=> {}

// const myObj = {
//  /* assumes as string by default i.e "name" */ name : "hitesh",
//  /* in this case we have to use double coat bcz it looks like two string -> to bind in one */ "full name": "deepak Sahu",
//   age : 23,
//   isLoggedIn : true
// }

//printing object
// console.log(myObj)  => { name: 'hitesh', age: 23, isLoggedIn: true }

// object member access ( . -> membership opeartor)
//1. console.log(myObj.name) =>hitesh
//2. console.log(myobj["name"]) => hitesh //must use double case in this syntax for keys


/*
Reason ...
js assumes key as a string thats why in some cases we can not access member like "full name" directly
*/

// console.log(myObj.full name) -> errorr
// console.log(myObj["full name"]) => deepak Sahu
// console.log(myObj["isLoggedIn"]) => true //okay


/* use symbol as key in object (***interview)  */


// const myObj = {
//   name : "hitesh",
//   age : 23,
//   mySym :"myKey" , // it is string not Symbol
//   isLoggedIn : false
// }

//Now

const mySym = Symbol("123") // first declare a symbol variable first

const myObj = {
  name : "hitesh",
  age : 23,
 /*put here inside [identifier]*/ [mySym] :"myKey", 
  isLoggedIn : false
}

//printing symbol value
// console.log(myObj[mySym])  =>myKey

//Members value change

 myObj.name = "Shyam baba"
// console.log(myObj.name) =>Shyam baba

//To freeze whole object
// Object.freeze(myObj)
// myObj.name ="rahul"
// console.log(myObj.name) => Shyam baba //still its same

//Adding function in js

myObj.greeting = function ()
{
  // console.log("Hello i am in object now")
}

// console.log(myObj.greeting) => we get function reference [Function (anonymous)]
// console.log(myObj.greeting()) => function excecutes and returns undefined bcz due to our function does not return anything so js automatically returns undefined(**)

//Using string interpulatio
myObj.greetingTwo = function(name)
{
  return console.log(`Hello Js User, Jay shree ${this.name}`) // this is a pointer points to current object member
//    return console.log(`My name is ${myObj.name}`)
 }
 console.log(myObj.greetingTwo())