// Object literal
// let username = 'hitesh'

 const user = {
  username : 'Hitesh',
  loginCount : 8,
  signedIn : true,

  getUserdetails : function(){
   // console.log('Got user details from databases');
   //console.log(`Username: ${username}`) // refers to module scope-> {}
  //  console.log(`Username: ${user.username}`)
  console.log(`Username: ${this.username}`) // this refers to current context

  }
 }

//  console.log(user.username)
//  console.log(user.getUserdetails())

// console.log(this) // module.exports -> {}(in node environment)
// console.log(this) // window object -> browser environment

/*
 above we discussed about only one object but if we want multiple object containing same properties nad methods -> constructor function comes

*/

// Constructor Function

// const promiseone = new Promise() //
// const myDate = new Date() //

/*

here new is a construct function used to construct an instance of given type

*/

function User (username, loginCount, isLoggedIn){ //constructor function
  this.username = username
  this.loginCount = loginCount
  this.isLoggedIn = isLoggedIn
  this.greeting = function (){
    console.log(`welcome ${this.username}`)
  }

  return this //to pass the whole object nut it is optional
}

const userOne = new User('hitesh',12,true)
const userTwo = new User('Rahul',34,false)

// console.log(userOne) 
//console.log(userTwo)

//*************** to verify object *********************

console.log(userOne.__proto__.constructor)  //[Function: User]
//console.log(userOne.constructor) //[Function: User]

// console.log(userOne instanceof User) //true
// console.log(userOne instanceof Object) //true




