
// function one(){
//   //console.log(this)
//   this.mk = 'miki'

//   console.log(this) //global object
// two()
// }

// function two(){
  
//   console.log(this.mk) //miki -> //global object
//   three()
// }

// function three(){
//   console.log(this) // global object
// }

// one()
  
// const f2 = () => {
//   // console.log(this) // {}exports object / module.exports
//   console.log(globalThis) // 
// }

// f2();

const user = {
  name : 'hitesh',
  age : 23,
  greet : function(){
     //console.log(globalThis)  // accessing global object inside object
    // globalThis.probhai = 'hitesh' -> defining property  from  an object to global object
    console.log(this)// refers to current object
  }
}

//user.greet()

//outside any function
// console.log(this) //=> {} -> global object has not created yet

/*
    javacsript module system
    ->in main file
    exports.add = (a,b) => a+b

//import file
    const Math = require('./main.js')
  console.log(Math.add(4,6))

  // export object sirf module tak hee simit hoti hai kaam bahar se kuch laana


// exports object  = {}


console.log(exports) // {}
console.log(module.exports) // {}
console.log(this === module.exports) //true
console.log(this === exports)   // true
console.log( this === global)//false

// plain function called hote hai without context 

global object  ke andar saare function and global varibale hote hai and this ab global object kp refere karta hai

// arrow function kaa own this nai hota ye apne legical scope se is laate hai jo ki global object se expoerts object ko access karta hai

 
 */

//access global object outside any function and objects
//console.log(globalThis)

