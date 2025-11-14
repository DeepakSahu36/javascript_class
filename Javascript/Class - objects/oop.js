// Object literal

const user = {
  username: 'hitesh',
  loginCount: 8,
  signedIn: true,

  getuserdetails: function () {
      //console.log('got user details from data base');
      /* imp this refers to current context   */

      //console.log(`Username: ${username}`) //it will show eroor bcz function also creates its own execution context 
         console.log(`Username: ${this.username}`)
          //console.log(this)
  }
}

/*

//access value
console.log(user.username)
console.log(user['loginCount'])

//accesssing methods
console.log(user.getuserdetails()) //don't forget to add ->() bcz its method not reference
console.log(user['getuserdetails']()) // method access usi8ng []

// this pointer extra
console.log(this)//in global context in node it points to {} empty object
console.log(this)//in global context in browser it poits window{} object

*/

// Constructor function

// const promiseOne = new Promise()
// const date = new Date()

/*
new -> Constructor Function
// Allows to create multiple instances from one object literals

*/

// about this

  function User( username, loginCount, isLoggedIn ){
  this.username = username;
  this.loginCount = loginCount;
  this.isLoggedIn = isLoggedIn;

  //this.variableName -> refers to current context varibale
  //while username/loginCount,isLoggedIn -> refere to parameter

  //we can also add function also

  this.greeting = function(){
    console.log(`Welcome ${this.username}`)
  }

// return this // we passon directly object -> if we don't write then js implicitly adds this(whne we use new)  but its better to writes explicitly 
}

//const userOne = User('hitesh',12,true) //returnd global objects if returns this has mentioned else undefined bcz globa obejct does not returns automatically

const userOne = new  User('hitesh',12,true) //creates new instances
const userTwo = new User('rohit',18,false)//this overwrite userOne data
console.log(userOne);
console.log(userTwo);

///userOne.greeting() //Welcome hitesh -> accessing methods

/* new keyword working process */
//step - 1 -> it creates an empty object{} known as instance
//step - 2 -> due to new keyword a constructor function is called(constructor property is called actually) and it assigns values in empty object and gives the  updated object 
// step - 3 -> this keyword helps to inject arguments
// step - 4 -> returns instance object

//lets  talk about constructor if its available can i see its properties

// const userThree = new User('pankaj', 2, true);
// console.log(userThree.constructor) //[Function: User] calls own function or itself
// console.log(userThree instanceof User) //true
// console.log(userThree instanceof Object) //true

