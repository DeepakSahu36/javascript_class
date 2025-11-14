
// ES6

class User {
  constructor(username, email, password) {
    this.username = username
    this.email = email
    this.password = password
  }

  encryptPassword() {
    return `${this.password}abc`
  }

  changeUsername() {
    return this.username.toUpperCase();
  }
}

const chai = new User('chai', 'chai@email.com', '123')

// console.log(chai.encryptPassword())
// console.log(chai.changeUsername())

//  Behind the scene

// function UserBehind(username, email, password) {
//   this.username = username
//   this.email = email
//   this.password = password

// /*
//    this.encryptPassword = function () {
//     return `${this.password}abc`

//   }
//   this.changeUsername = function () {
//     return this.username.toUpperCase();
//   }
//   in this case the propertirs and methods will be declared directly inside child object
// */

// // }

// defining in prototype object of function 

// UserBehind.prototype.encryptPassword = function () {
//      return `${this.password}abc`
// }

// UserBehind.prototype.changeUsername = function () {
//      return this.username.toUpperCase();
// }


// const chaiBehind = new UserBehind('chaiBnd','chai@behind.com','12B')
// console.log(chaiBehind)
// console.log(chaiBehind.encryptPassword())
// console.log(chaiBehind.changeUsername())

//***** prototypal behavior of classes */

class Person {
  constructor(username){
    this.username = username
  }

  logMe(){
    console.log(`Username: is: ${this.username}`);
  }
}

class Teacher extends Person {
  constructor(username, email, password){
    super(username)
    this.email = email
    this.password = password
  }

  addcourse(){
    console.log(`New course was added by ${this.username}`)
  }
}

const tchai = new Teacher('tchai','tchai@email.com','t234')
tchai.addcourse()

const masalaTea = new Person('hitesh')

//masalaTea.addcourse() // not accesed
masalaTea.logMe()
tchai.logMe()

 console.log(tchai === masalaTea)
console.log(Teacher instanceof Person)
console.log(tchai instanceof Teacher)
console.log(masalaTea instanceof Person)

