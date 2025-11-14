//Example -1 

/*

export let name = "Yahoo baba"
export function sayHii(){
  console.log("Hii")
}

export class User{
  constructor(){
    console.log("piki")
  }
}

*/


//Example -2 

/*

let name = "Yahoo" 

function callMe(){
  console.log("Hello bhai")
}

class User{
   constructor(){
    console.log("User class")
  }

}

export {name,callMe,User}

*/


// Example -3(Aliasing)

/*
 
//import aliasing

export  let name = "Yahoo"

//export aliasing

function veryLongFunction(){
  console.log("bhai mera naam karan hp gaya")
}

export {veryLongFunction as shortname}

*/

//Example -4

/*

function defaultFun(){
  console.log("i am default bro")
}

export default defaultFun

*/

//Example -5(mixed export)

/*

export const age = 34
let fname = "Deepak"
export default fname

*/

//Example - 6(export all)

/*
let name = "yahoo"
function biki(){
  console.log("Hello biki")
}

export {name,biki}

*/

//Example -7 (Export default)

/*

const name = "Deepak"
const age = 21
function greet(){
  console.log("Hello deepak")
}



export default {name,age,greet}

*/


// Example -8 ( aggregate)

import {user} from "./bridge.js"
user("baba")











