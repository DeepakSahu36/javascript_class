// function

//function declaration and definition

function myfun() {
  console.log('H')
  console.log('i')
  console.log('t')
  console.log('e')
  console.log('s')
  console.log('h')
}

//function Execution / call
// myfun() //->call/execute
// myfun   //-> ReferenceError(bahan rehta hai)

//function to add two numbers

// function addTwoNumbers (number1, number2){  //arguments
//   console.log(number1 + number2)
// }

//addTwoNumbers() //NaN //no parameters

//addTwoNumbers(3,4); //parameters

//returning from function

function addTwoNumbers (number1, number2){  //arguments
  let result = number1 + number2
  return result
  // return (number1 + number2)
  //console.log('hii') //nothing will execute after return keyword
}

const res = addTwoNumbers(5,6)
//console.log(res)

function loginUser(username = 'shyam'){ //default parameter
  if(!username){
  console.log('Please enter username');
  return

    }
   return `${username} just logged in`
}

//console.log(loginUser()) //undefined just logged in -> undefined parameter has not passed
//console.log(loginUser('hitesh')) //hitesh just logged in

// function calculateCartPrice(...num1){ //rest Operator(...)

//   return num1
// }
// console.log(calculateCartPrice(2)) //2
//console.log(calculateCartPrice(2,200,400,500)) // [2,200,400,500]

//case - 2

// function calculateCartPrice(val1,val2,...num1){ //rest Operator(...)

//   return num1
// }
// console.log(calculateCartPrice(2,400,908,90)) //[ 908, 90 ] //2 and 400 stored in val1 and val2 respectively

// *********** Function Expression Style *****************//
const funExp = function () {
  console.log('i am function Expression')
}

// reference
//console.log(funExp) //[Function: funExp] 

//call/Execution
//funExp() //i am function Expression

/************** callback  function ************* */

const callbackFun = () => {
  console.log('i am callback function')
}

//reference
// callbackFun

// call/Execution
//callbackFun(); //i am callback function

//************passing object to function *******************

// const user = {
//   username : 'hitesh',
//   price : 199
// }

// function handleObject(myObj){
//   console.log(`username: ${myObj.username} and price is : ${user.price}`)
// }

// handleObject(user) //passing object

//**pass object directly  

//handleObject({username:'shyam',price: 222})

//********************** pasing array to function *****************

// const arr = [12,34,56,67]

// function returnSecondvalue (myarr){
//   return myarr[1]
// }

//console.log(returnSecondvalue(arr)) //34
//pass array directly
// console.log(returnSecondvalue([2,5,7,9])) //5

//********** paassing function ***************** */

 function icall (funholder){
   funholder();
 }


//  function f1(){
//   console.log('f1 called ');
//  }

//  const f2 = function () {
//   console.log('f2 called');
//  }

//  const f3 = () => {
//   console.log('f3 called');
//  }

 //passing 

//  icall(f1);//simple
//  icall(f2);//expression
//  icall(f3);//callback

//call directly

//expresion

icall( function () {
  console.log('f2 called ');
})


icall(  () => {
  console.log('f3 called ');
})

