// //object literal 

// const user = {
//   name : "hitesh",
//   age : 23,
//   getDetails: function(){
//     console.log(`Name : ${this.name} and age is ${this.age}`)
//   }

// }

// const dm = Object.create(user)
// // console.log(dm)
// // console.log(dm.name)
// // console.log(dm.age)
// //  dm.getDetails()
// dm.name = "oiki"
// dm.age = 45
// dm.getDetails()


// //constructor way

// const user3 = new Object()

// function createUser(name,age){
//  this.name = name
//  this.age = age
//  this.getData = function(){
//   console.log(`Name : ${this.name} and age is ${this.age}`)
//  }
//  return this
// }

// const p1 = new createUser("raghav",34)
//  //console.log(p1)
// // p1.getData()

// const obj1 = {
//   name : "hello",
//   age  : 35,
//   getView : function(){
//     console.log(this.name ," and ", this.age)
//   }
// }

// const obj2 = {}
// obj2.__proto__ = obj1
// //console.log(obj2)

// function Customer(name,bal,acc){
//   this.name = name 
//   this.balance = bal
 
//   this.checkBalance = function(){
//     console.log(`Available balance is : ${this.balance}`)
//   }
// }

// Customer.prototype.deposit = function(amount){
//   this.balance += amount
//   console.log(`${amount} credited successfully and current balance is : ${this.balance}`)
// }

// Customer.prototype.withdraw = function(amount){
//    this.balance -= amount
//   console.log(`${amount} debited successfully and current balance is : ${this.balance}`)
// }

// const c1 = new Customer("hitesh",100)
// const c2 = new Customer("pihu",300)

// // console.log(c1)
// // console.log(c2)

// // c1.checkBalance()
// // c2.checkBalance()
// c1.deposit(500)
// c2.withdraw(100)
// console.log(c2.balance)

// c1.balance = 100000
// c1.checkBalance()  

/* in the above code object can directly access some properties show we have to do something so that it ca be a private member */

function Customer(name,bal){
  let balance; //creted a private member that can be accesed outside this function and also not be shred with object and constructor function
  this.name = name
  balance = bal
  this.account = Customer.generateAcc()

  this.checkbalance = function(){
    console.log("Available balance is : ",balance)
  }

  this.deposit = function(amount){
    balance += amount
    console.log("deposited and Current balance is :", balance)
  }

  this.withdraw = function(amount){
    balance -= amount
    console.log("withdrawn and Current balance is :", balance)
  }

}

Customer.lastAcc = 1000    // this will not transfer and instance as well as inheritance 
Customer.generateAcc = function(){
  let baseAcc ="2560010000"
  return  `${baseAcc}${Customer.lastAcc++}`
}

const c1 = new Customer("hitesh",100)
console.log(c1)

/*
c1.deposit(200)
c1.checkbalance()
c1.withdraw(60) 
*/

const c2 = new Customer("Sagar",300)
console.log(c2)






















