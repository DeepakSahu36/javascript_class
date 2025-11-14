// ES6

/********************* OOPs way **************************** */
// class User {

//   constructor(username, email, password)
//   {
//     this.username = username
//     this.email = email
//     this.password = password
//   }

//   encryptpassword(){
//    return `Password  Encrypted: ${this.password}abc`
//   }

//   changeUsername(){
//     return `${this.username.toUpperCase()}`
//   }

// }

// const chai = new User('chai', 'chai@gmail.com', '123')
//const Tea = new User('Tea', 'tea@gmail.com', '125')

// console.log(chai.encryptpassword())
// console.log(chai.changeUsername())
// console.log(Tea.encryptpassword())
// console.log(Tea.changeUsername())

//**************** Behind the Scene / under the hood *******************

function User(username, email, password)
{
   this.username = username
    this.email = email
    this.password = password
}

User.prototype.encryptpassword = function(){
    return `Password  Encrypted: ${this.password}abc`
}

User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}

const chai = new User('Chai', 'chai@gmail.com', '125')
const Tea = new User('Tea', 'tea@gmail.com', '125')

console.log(chai.encryptpassword())
console.log(chai.changeUsername())
console.log(Tea.encryptpassword())
console.log(Tea.changeUsername())
