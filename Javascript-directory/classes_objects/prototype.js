// let p1 = {
//   name : "hitesh",
//   greet : function(){
//     console.log(`My name is ${this.name}`)
//   }
// }

// let p2 = {
//   name :" srikant",
//   age : 23,
// } 

// p2.__proto__ = p1

// p2.greet()
// // p1.greet()


function Animal(name){
 this.name = name 
}

Animal.prototype.eat = function(){
  console.log(`${this.name} is eating`)
}


function Dog(name){
Animal.call(this,name)
}

Dog.prototype = Object.create(Animal.prototype)
Dog.prototype.constructor = Dog

const dog = new Dog("Tommy")
dog.eat()


function callMe(){

  //let nn = "hitesh"

  console.log("hello")
}

callMe.nn = "hitesh"
//console.log(callMe.nn)
console.log(callMe.prototype)

callMe.prototype.bb = function(){
  console.log("happy ware")
}





