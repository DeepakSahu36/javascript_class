/*
const person1 = {
  name: 'Rahul',
  greet: function (age, city) {
    console.log(`hello i am ${this.name} age ${age} from ${city}`)
    console.log(this)
  }
};

//person1.greet(23,'jhansi');

const person2 = {
  name: 'priya'
}; 

person1.greet.call(person2,34,'bramhin')

//person2.__proto__ = person1
//person2.greet(12,'kit')

const person3 = {
  name: 'deepak'
};

let myarr = [12,'Berhampur']
person1.greet.apply(person3,myarr)

const person4 = {
  name: 'srikant'
}


// const sriDetails = person1.greet.call(person4,23,'shyam')

//console.log(sriDetails) //undefined

const sriDetails = person1.greet.bind(person1,23,'shyam')
sriDetails()



*/

function setUsername(username) {
  // complex DB calls
  this.username = username
}

function createUser(username, email, password) {
  setUsername.call(this, username)
  this.email = email
  this.password = password
}

const chai = new createUser('chai', 'chai@email.com', '123#')
// console.log(chai)
// console.log(globalThis)
