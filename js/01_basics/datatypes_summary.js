//primitive(follows call by value)

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

const name = 'hitesh'
const username = "mukesh"
const username2 = `hello` // string interpulation

//console.log(typeof username2)//string

const score = 100
const negValue = -4
const scoreValue = 100.3

// console.log(typeof scoreValue)  //number

const isloggedIn = true
const tempOutrside = null
const something = undefined
let userEmail; //undefined
 

const id = Symbol('123')
const anotherId =  Symbol('123')

//console.log( id === anotherId ) //false

const bigNumer = BigInt(12141646154391575465)
const bigNumer2 = 5467436182346195719715n;

// Reference type (Non - primitive) ( follows call by reference )

// Array, Object, function

const myarr = ['saktiman',true, 230]
// console.log(typeof myarr) //object

const myObj = {
  name : 'hitesh',
  age : 23
}

// console.log(typeof myObj)  //object
console.log(myObj.name) //

const myfun = function () {
  console.log('Hello javascript');
}

//console.log(myfun)//its only function reference
//console.log(myfun()) //Hello javascript
//console.log(typeof myfun)  //function (function object)

/*
console.log(id2)
if variable does not exist and if we do typeof -> undefined
*/


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/* Memory */

// Stack(premitive) , Heap(non-premitive)

// call by value

let myname = 'hitesh'
let anotherName = myname

anotherName = 'mukesh' // value changed

// console.log(myname) //hitesh
// console.log(anotherName) //mukesh

// call by Reference 

let userOne = {
  email: 'user@google.com',
  upi : 'user@ybl'
}

let usertwo = userOne

usertwo.email = 'libicom@.ai'

// console.log(userOne.email) //libicom@.ai
// console.log(usertwo.email) //libicom@.ai

