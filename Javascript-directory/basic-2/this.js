// this -> refers to current context( the object in whicj current code is running)

// function sayHello(){
//   console.log(" hii , i am a function");
// }

//sayHello -> function reference

//sayHello()
// 

 //let name = "bahar hun bhai"

 /*

const myObj = {
  name : "hitesh",
  sayHello : function(){
    console.log(`Hii ${this.name}`);
    console.log(this)
  }
}

*/

//myObj.sayHello -> reference

// myObj.sayHello()

// //console.log(myObj.name)

// myObj.name = "pihul"

// myObj.sayHello()

/*


function sayHello(){
  console.log(this);
}

sayHello()

let sayHello1 = function(){
    console.log(this);
}

sayHello1()

let sayHello2 = () => {
  console.log(this)
}

sayHello2()


*/

globalThis.name ="miki"

var name = "miki"
let age = 34
const greet = "kjnck"

function hii(){
  console.log("Hello baby")
}


console.log(this)




// nhb = "hsdjknb"
// console.log(global)

/********** behaviour of this in  different Context **********************
 
Context                 this kaa value                        example
--------                ------------------                   ----------------
Global Context    |    gloabl(Node.js)/window(Browser)  |   window -> console.log(window)/ console.log(this)
                  |                                     |   Node -> console.log(gloabl) / console.log(gloablThis)
_________________________________________________________________________________________________________________

Module Wrapper me |  module.exports                     |    this.x = 10 === module.exports.x = 10
_________________________________________________________________________________________________________________

Function Call me  | global(Non-Strict)/undefined(Strict) | function a(){console.log(this);}

_________________________________________________________________________________________________________________

Method call me   |   jis object par method call hua ho   |  obj.func -> this === obj

_________________________________________________________________________________________________________________

Arrow Function me |  Parent Scope kaa this               |   const x = () => {console.log(this);}

_________________________________________________________________________________________________________________


*/


                      
                           