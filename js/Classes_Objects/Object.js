function multiplyBy5 (num){
  return num*5
}

//console.log(multiplyBy5(4))

// Objective nature of function

multiplyBy5.power = 4

//console.log(multiplyBy5.power)
//by default properties of function object
// console.log(multiplyBy5.name)
// console.log(multiplyBy5.length)
// console.log(multiplyBy5.prototype)

function createUser(username, score){
   this.username = username
   this.score = score
  
}

// defining methods inside function.prototype

createUser.prototype.increment = function(){
 this.score++;
}

createUser.prototype.printMe = function(){


  console.log(this.score)
}

const chai = new createUser('chai',25)
const Tea =  new createUser('tea',250)

chai.increment()
chai.printMe()

