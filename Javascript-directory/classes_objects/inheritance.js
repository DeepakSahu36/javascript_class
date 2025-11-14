
class User {
  constructor(username){
    this.username = username
  }

  logMe(){
    console.log(`username is ${this.username}`)
  }
}

class Teacher extends User{
  constructor(username,email,password){
    super(username)
    this.email = email
    this.password = password
  }

  addCourse(){
    console.log(`A new course was added by ${this.username}`)
  }
}


const chai = new Teacher("chai","chaiTeacher@.ai","56")
chai.addCourse()

const masalaChai = new User("masalachai")

masalaChai.logMe()
chai.logMe()

console.log(chai === masalaChai)
console.log(chai === Teacher)

console.log(chai instanceof Teacher)
console.log(chai instanceof User)



//*********************************** prototype based syntax *******************************************

//   function Animal(name){
//   this.name = name 
// }

// Animal.prototype.eat = function(){
//   console.log(`${this.name} is eating`)
// }


// function Dog(name, id){
//   Animal.call(this,name)
// this.id = id
// }


//  Dog.prototype = Animal.prototype


// Dog.prototype = Object.create(Animal.prototype)
// Dog.prototype.constructor = Dog

//first inherit methods then add new methods in ptototype otherwise parent methods will bee replaced by child methods

// Dog.prototype.bark = function(){
//   console.log(`${this.name} is barking`)
// }

// const dog = new Dog("miki",23)
// // console.log(dog)

// // dog.eat();
// // dog.bark()

// console.log(dog.constructor)
// console.log(Dog.prototype)   //same 
// console.log(Animal.prototype)  //same
