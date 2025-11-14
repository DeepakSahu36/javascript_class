//*********************************** */ Premitive ( call by value) *************************************//
//  call by value means -> getting copy of date not the memory reference
// 7 types: string, number, boolean, null, undefined,bigint, symbol

let name = "hitesh" // string
let  passWord = "123@abc" //string

const score = 100  //number
const scorevalue = 100.3 // also consider as number

let largeNum = 2156672354n; // bigint type -> 1 declaration style
let maxNum = BigInt(467323); //bigint type -> 2 declaration style

const isLoggedIn = false;true //boolean

const outsidetemp = null //type null stand alone value type -> object 

let userEmail; // output => undefined type -> undefined
 let myEmail = undefined;  //=> storing undefined manually


const  id = Symbol('123')
const anotherId = Symbol('123') // Returns a new unique Symbol value even we pass same parameter

// if ( id === anotherId)
// {
//   console.log("yes")
// }
// else{
//   console.log("false")  
// }
//op => false



//******************************Non- Premitive (call by Reference/Reference) ****************************************//
//3 types:  Array, Object, Function

//Array declarations
const heros = ["hitesh", "rohit", "aditya"]; // can be multitype declaration - 1
const heros1 = ["hitesh", true, 100];   // can be multitype declaration - 2

// Object declarations
//enter value as key value pair ( key : value);

const mydata = {
   name : "Hitesh",
   age : 23

}


//Function declaration

const myfun = function ()
{
  // console.log("hii i am function")
}

//to check datatype 
// console.log(typeof(heros)) => object
// console.log(typeof(mydata)) =>object
// console.log(typeof(myfun))   =>functin / object function
//Javacsript is a dynamic typed language
const score1 = 100 // in this declaration we do not write the type javascipt automatically finds this

//************************** Memory and Threads *************************************************** */
 // ********************************Stack (Premitive) // we get only copy of value*****************************//

 let myYoutubename = "hiteshcoding"

 let anothename = myYoutubename

 anothename = "chaiaurcode"  //changing in anothername value does no change myYoutubename value so actually we get copy of the value

//  console.log(myYoutubename) => hiteshcoding
//  console.log(anothename)   => chaiaurcode
 
 //********************************* */  Heap ( Non - Premitive) // we get reference(Address) of value ********************//

 let userOne  = {
  email : "user@google.com",
  upi : "user@ybl"

 }

 let userTwo = userOne

 userTwo.email ="abc@gmail.com" // changing in userTWO email value also affects in userOne email bcz userTwo has same reference that have userOne

//  console.log(userOne.email) => abc@gmail.com
//  console.log(userTwo.email)  => abc@gmail.com

