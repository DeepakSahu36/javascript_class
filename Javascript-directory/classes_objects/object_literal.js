// object literal 

const user = {
  username : "hitesh",
  email : "ai.com",
  age : 23,
  getUserDetails : function (){
   // console.log(this)
    console.log(this.username)
  }
}

// console.log(user['username'])
// console.log(user.username)
// console.log(user.getUserDetails)
 //user.getUserDetails()

//  const myObj = new Object()
 //console.log(myObj) //{} -> empty object

//  function User(username, loginCount, isLoggedIn){
//     this.username = username
//     this.loginCount = loginCount
//     this.isLoggedIn = isLoggedIn
//     //console.log(this)
//   return this
//  }

//  User.prototype.greet = function(){
//   console.log("hii babay")
//  }

//  const myobj = new User("hitesh",3,true)
//  //console.log(myobj)

//  const  myobj2 = new User("rahul",7,false)
// //  console.log(myobj2)
//  console.log(myobj)

//console.log(myobj.__proto__)
// console.log(myobj.__proto__.constructor)
// console.log(myobj.constructor)

// console.log(myobj instanceof User)
// console.log(myobj instanceof Object)



