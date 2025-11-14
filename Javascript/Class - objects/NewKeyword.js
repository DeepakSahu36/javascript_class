// function object

function multiplyBy5(num) {
  return num * 5
}

multiplyBy5.power = 2

// console.log(multiplyBy5(5)) // Normal function behaviour => 25
// console.log(multiplyBy5.power) // 2
// console.log(multiplyBy5.name)  //multiplyBy5
// console.log(multiplyBy5.length) //1
// console.log(multiplyBy5.prototype) //{}
// console.log(multiplyBy5.constructor) //[Function: Function]
// console.log(multiplyBy5.prototype.constructor.name) //multiplyBy5

//when we define a function then js automatically attach an empty object

function createUser(username, score ) {

  this.username = username
  this.score = score

}

//declaring own propertry inside property

createUser.prototype.increment = function () {
 this.score++
}

createUser.prototype.printme = function ()
{
  console.log(`Price is : ${this.score}`)
}

const chai = new createUser('chai', 25)
const tea = new createUser('tea', 250)


chai.printme() //Price is : 25
tea.printme() //Price is : 250

/* 
Here's what happens behind the scene when the new keyword is used:

 -> a new object is created : the new keyword initiates the creation of a new javascript object

 -> A prototype is linked: the newly created object gets linked to the prototype property of the constructor function.
    this means that it has access to properties and methods defined on the constructor's prototype

 -> the constructor is called : the constructor function is called with the specified arguments  and this is bound to the newly created object. if no explicit return is specified from the constructor.
    js assumes this, the newly created obj , to be the intended reeturn value

 -> A new object is returned : After the constructor function has been called , if it doesn't retur a non-primitive value (object, array, function etc.),the newly created object is returned
   */
