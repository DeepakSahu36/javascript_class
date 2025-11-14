
// function one(name){
//   this.name = name
// }


// function two(age,name){
//   this.age = age
//   one.call(this,name)
// }

// function three(id,age,name){
//   this.id= id
//   two.call(this,age,name )
// }

// let arr = ["k7",24,"hitesh"]

// let user = {}


// three.apply(user,arr)

// console.log(user)

// function Animal(name){
//   this.name = name
// }
// Animal.prototype.eat = function(){
//  console.log(`${this.name} is eating`)
// }

// function Dog(name,id){
//   Animal.call(this,name)
//   this.id = id
// }

// Dog.prototype = Object.create(Animal.prototype)
// Dog.prototype.constructor = Dog

// Dog.prototype.bark = function(){
//  console.log(`${this.name} is barking`)
// }

// let dog = new Dog("miki","23g")
// console.log(dog)
// dog.eat()
// dog.bark()

// class User{

//   constructor(){
//     console.log('jsbhdj')
//   }

//   addData(name){
//     this.name = name 
//   }

//   hii(){
//     console.log('hey hii');
//   }

//   hello(){
//       console.log('hey hello');
//   }

// }

// let p1 = new User()
// // p1.hii()
// // p1.hello()
// p1.addData("deepak")
// p1.age = 23
// console.log(p1)

let mk = {
  fn : function myfun(){
    console.log("hkkk")
  }
}

mk.fn()









 