// Use -> kisi object ki property ko controled tarike se access yaa modify karne ke liye
//define by using get and set

//problem


// let Person = {
//   _age : 23,

//   setAge : function(age){
//   if ( age > 0){
//      this._age = age
//   }else{
//     console.log('Invalid date');
//   }
//   }

// };
// console.log(Person._age) //23
// Person.setAge(-12) // does not feels like property



//Solution

// let Person = {
//   _age : 23,
  
// get age (){
//   return this._age;
// },

// set age(myage){
//  if ( myage > 0)
//  {
//   this._age = myage;
//  }else{
//   console.log('invalid age!😡')
//  }
// }
// };

// console.log(Person.age)//23
// Person.age = 12
// console.log(Person.age) //12
// Person.age = -3 //invalid age!😡


// with class 

/*

class User {
  constructor(email, password){
     this.email = email
     this.password = password
  }

  get email(){
    return this._email.toUpperCase()
  }
 set email(value){
  this._email = value

 }
  get password(){
    return this._password + '#df4'
  }
  
  set password(value){
   this._password = value;
  }
}

const chai = new User('hitesh@ai','abc')
console.log(chai.email)
console.log(chai.password)

*/

// with constructor function


// function User(email, password){
//   this._email = email;
//   this._password = password;

//   Object.defineProperty(this,'email',{
//     get : function(){
//       return this._email.toUpperCase()
//     },
//     set : function(value){
//      this._email = email
//     }
//   })

//    Object.defineProperty(this,'password',{
//     get : function(){
//       return this._password + '#2'
//     },
//     set : function(value){
//      this._password = password
//     }
//   })
// }

// const chai = new User('hitesh@si','abc')
// console.log(chai.email)
// console.log(chai.password)


/********  with object ************** */

// const User = {
//   _email: 'hitesg.gma',
//   _password : '123',

//   get email(){
//     return this._email.toUpperCase()
//   },
//   set email(value){
//    this._email = value
//   }

// }

// const Tea = Object.create(User)
// console.log(Tea.email)


/****** READ ONLY PROPERTY ************ */

class Circle {
  constructor(radius){
    this._radius = radius
  }
  get area(){
    return Math.PI * this._radius * this._radius;
  }
}

const round = new Circle(4)
console.log(round.area)
round.area = 100 // does not change no setter defined
console.log(round.area)