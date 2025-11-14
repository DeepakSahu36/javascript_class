//Prototype -> is a hidden property exist in all object that points to another object(parent object) useed to access properties and methods of parent objects

// const Person = {
//   name :  'hitesh',
//   greet : function(){
//     console.log(`my name is :${this.name}`)
//   }
// }

// console.log(Person.name) //hitesh
// Person.greet();  //my name is :hitesh

// const Child = {
//   name : 'rohit',
//   age : 23
// }
// Child.__proto__= Person
// console.log(Child.age)  //23
// Child.greet()          //my name is :rohit



// Example -

let myName = 'hitesh  '
let mychannel = '  chai   '

// console.log(myName.trim().length)
// console.log(myName.truelength())
// console.log(chai.truelength())

let myHeros = ["thor","spiderman"]

let heroPower = {

  thor :'hammer',
  spiderman : 'sling',

  getSpiderPower : function(){
    console.log(`spidy power is : ${this.spiderman}`)
    
  }

}

// defining own methods in parent Object

Object.prototype.hitesh = function(){
 console.log('hitesh is present in all object')
}
// myHeros.hitesh()
// heroPower.hitesh()

// To inject in array

Array.prototype.heyhitesh = function(){  // prototype is also a property but it is used to define propert and method in that object
  console.log('Hiteh says hello')
}

//myHeros.heyhitesh()
// heroPower.heyhitesh()


// inheritance
const User = {
  name : "chai",
  email : 'chai@email.com'
}

const Teacher = {
  makeVideo : true
}

const TeachingSupport = {
  isAvailable : false
}

const TAsupport = {
  makeAssignmet : 'js assignment',
  fullTime : true,
  __proto__ : TeachingSupport, //__proto__ its a proprty here to link to object(it is inside linking  )
}

console.log(TAsupport)
console.log(TAsupport.isAvailable)

//outside linking
Teacher.__proto__ = User

// Modern Syntax

Object.setPrototypeOf(TeachingSupport, Teacher)


// now our task/challange

let anotherusername = 'chaiaurcode   '
String.prototype.truelength = function () {
  console.log(this)
  console.log(`True length is: ${this.trim().length}`)
}

anotherusername.truelength() //here this refers to anotherusername
'hitesh'.truelength() //this kaa matlab jish
"iceTea".truelength() //this kaa matlab jish
