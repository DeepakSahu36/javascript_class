// /*********** class based syntax **************** */
// class User{
//   constructor(email, password){
//     this.email = email
//     this.password = password
//   }
//   get email(){
//     return this._email.toUpperCase()
//   }

//   set email(value){
//      this._email = value
//   }

//   get password(){
//     return this._password.toUpperCase()
//   }


//   set password(passwordvalue){
//    this._password = passwordvalue
//   }
// }

// const hitesh = new User('h@hitesh.ai','abc')
// console.log(hitesh.password)
// console.log(hitesh.email)
// console.log(hitesh._password)

// console.log(hitesh._email)
// console.log(hitesh)

/************ function based syntax ***************** */

function User( email, password){
  this._email = email
  this._password = password 
  Object.defineProperty(this,'email',{
    get : function(){
      return this._email.toUpperCase();
    },
    set : function(value){
     this._email = value
    }
  })

    Object.defineProperty(this,'password',{
    get : function(){
     return  this._password.toUpperCase();
    },
    set : function(value){
     this._password = value
    }
  })

}

const chai = new User('deepa@mail.com', 'abc')
console.log(chai.email)
// console.log(chai._email)
// console.log(chai.password)
// console.log(chai._password)

/******************* object based syntax ******************** */

// const User = {
//   _email: 'h@email',
//   _password : 'abc',
//   get email(){
//    return  this._email.toUpperCase()
//   },
//   set email(value){
//     this._email = value
//   }

// }
// console.log(User.email)

// // factory function

// const Tea = Object.create(User)
// console.log(Tea.email)