// This -> keyword refers to current context(the object in which current code are running)

const user = {
 // username : 'hitesh',
  price : 999,
  welocome : function () {
    console.log(`${this.username}, welcome to website`)
    //console.log(this)
  }
}

// user.welocome()
// user.username = 'sam'
// user.welocome()


//Module  scope ==> console.log(this)  -> {}(node Environment)

  /*
 this.name = 'hitesh'
this.id = 23
console.log(this.name)//properties will store in empty object

  */ 

//Global scope => console.log(this) ->window {} (browser Environment)

/*

 this.name = 'hitesh'
this.id = 23
console.log(window.name)//properties will store in window object

*/

// function chai() {

//   console.log(this.name) //if property does not exist -> undefined
// }

// chai() //refers to gloabl object in node environment
       //refers to window object in browser Environment

//fun Expression 

// const chai = function () {
//   console.log(this) //global object
// }

// chai()

//callback function

// const chai =  () => {
//   console.log(this) //empty  object
// }

// chai()

/************* Arrow function *********** */

//syntax => () => {}

//   const addTwo = (num1,num2) => {
//     return num1 + num2
//   }

//  console.log(addTwo(2,5))

//const addTwo = (num1,num2) => (num1 + num2)  //Implicit return 
// console.log(addTwo(6,7))

// const addTwo  = () => {username: 'chai'} //returning object   wrong way
// console.log(addTwo()) //udefined

const addTwo  = () => ({username: 'chai'})  //right way use ()
// console.log(addTwo()) // {username: 'chai'}





