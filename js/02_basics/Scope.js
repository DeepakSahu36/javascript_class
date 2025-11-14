
//scope is an area where varibale are alive
//global scope
// var c = 300
let a = 200
if (true){  //block scope
  let a = 10
 // console.log('inner: ',a) 
let b = 20
// var c = 30
   c = 30
}

//console.log('outer: ',a)

// console.log(a) => a in not defined
// console.log(b)// => a in not defined
// console.log(c) // 30 accessible outside

// Notes -> global scope in node environment is Global object
// global scope in browser environment is window  object

//scope says => 1line code inside scope then no need {} by ddefault its scope will be still first end of first line
      //       => more than one line use {i am good for you}

// Nested Scope

// function one(){
//   const username = 'hitesh'
//   function two(){
//     const website = 'youtube'
//    // console.log(username)
//   }

//  // console.log(website)
//   two()
  
// }

// one()

//with if else 

if (true){
  const username = 'hitesh'
  if(username === 'hitesh ')
  {
    const website = 'youtube'
    //console.log(username + website)
  }

  //console.log(website) =>Error - out of the scope
}

//console.log(username) => Error - out of the scope

// ++++++++++++++++++++++ interesting +++++++++++++

/******** function hoisting ************* */
//  console.log(addone(9)) //before definoition Execution 

//  function addone (num){
//  return num + 1
//  }

//  console.log(addone(5)) //call after definition

 // function expression 

//  console.log(addTwo(3)) //error

//  const addTwo = function (num2) {
//    return  num2 + 2
//  }

//callback function

// console.log(three(5)) //Error

 const three = (n) => n + 3 //implicit return 

 /*
 implicit return says if return keyword used then must add {} else not

 */

/******** variable hoisting ************** */


// console.log(n1) //error
// let n1 = 78;

// console.log(num) // undefined
// var num = 12;
