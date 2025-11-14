// ES6 -> class based syntax

class User {

  constructor(username, email, password){
  this.username = username
  this.email = email
  this.password = password
  }

  encryptPassword(){
    return `${this.password}abc`
  }

  changeUsername(){
    return `${this.username.toUpperCase()}`
  }
}

const obj1 = new User("chai","chai@gmail.com","123")

// console.log(obj1)

// console.log(obj1.changeUsername())
// console.log(obj1.encryptPassword())

function Userfun(username,email,password){
    this.username = username
  this.email = email
  this.password = password
}

Userfun.prototype.changeUsername = function(){
   return `${this.username.toUpperCase()}`
}

Userfun.prototype.encryptPassword = function (){
  return `${this.password}abc`
}

const obj2 = new Userfun("tea","tea.com","124")
console.log(obj2)
console.log(obj2.changeUsername())
console.log(obj2.encryptPassword())