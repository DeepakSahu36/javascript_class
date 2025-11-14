function setUsername ( username ){
  //complex DB calls
  this.username = username
  console.log(this)
}

function createUser ( username, email, password ){

 //setUsername(username)//in this case actually call goes but does not do anything after execute its removed from call stack
 setUsername.call(username)//it will alos do the samething
 //setUsername.call(this, username)//call passes current execution context to another function /The object to be used as the current object.


  this.email = email
  this.password = password
}

const chai = new createUser ("chai", "chai@google.com", '123')

console.log(chai) 

// setUsername();
//console.log(Object.username)

// createUser {
//   username: 'chai',
//   email: 'chai@google.com',
//   password: '123'
// }