

// function sayName(){
//   console.log('H')
//   console.log('i')
//   console.log('t')
// }

/*
sayName -> function reference
sayName() -> function call
*/

// function addtwoNumber(num1,num2) //parameter list
// {
//  console.log(num1+num2)
// }
// addtwoNumber(3,7)//argumnet list

// to9 return a value

// function addtwoNumber(num1,num2) //parameter list
// {
//   let result = num1 + num2
//    return result
// }
//  const resultStore = addtwoNumber(3,7)

 //console.log(resultStore)

//  function loginUserMessage(username='sam'){
//   if(!username){ //username === undefined
//   console.log('plz enter a usename ')
//   return
//   }
//   return `${username} just logged in`
//  }

 
  //console.log(loginUserMessage('hitesh')) // hitesh
 // console.log(loginUserMessage('')) // just logged in
// console.log(loginUserMessage()) //undefined just loggedin 


function calculatecartprize(val1,val2,...num1){
  return num1
}

//console.log(calculatecartprize(23,67,45,90))

// passing object to function

// const user = {
//   username :' hitesh',

//   price: 999

// }


function handleObject (anyObject){
 console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`)
}

//handleObject(user)
//passing objet direcly

handleObject({
  username :' hitesh',
  price: 999
})

const myarr = [200,400,1000,145]
function returnSecondvalue(getarray){
return getarray[1]
}

//console.log(returnSecondvalue(myarr))
//console.log(returnSecondvalue([67,88,99]))



function callthis(){
  console.log(this)
}

//callthis()

let funExp = function(){
  console.log(this)
}
// funExp();

let funErrow = () => {
  console.log(this)
}

// funErrow();

//  function addOne(num) {
//   num + 1
//  }

let addOne = (num) => ([6,8,3])
 
 console.log(addOne())




