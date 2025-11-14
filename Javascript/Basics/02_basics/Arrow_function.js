/******************** this keyword ************* */
//-> refers current context (current scope)
const  user = {

  username : "hitesh",
  price:999,
  welcomeMessage: function()
  {
    ///console.log(`${username}, welcome to website`) //-> username undefined(wrongway and cause eror)
   // console.log(`${user.username}, welcome to website`) //->hitesh, welcome to website
   console.log(`${this.username}, welcome to website`) // -> hitesh, welcome to website (using this keyword)
  /* console.log(this);

   hitesh, welcome to website
{
  username: 'hitesh',
  price: 999,
  welcomeMessage: [Function: welcomeMessage]
}
shyam, welcome to website
{
  username: 'shyam',
  price: 999,
  welcomeMessage: [Function: welcomeMessage]
*/
   
  }
}

// user.welcomeMessage()
// user.username = "shyam"
// user.welcomeMessage()

//console.log(this);// ->{} in node environment this refersto an empty object beacuse there is no context in gloabl

/****************  Important(Interview) **************
 if we do console.log(this) in browsere enivironment then it referes to window object

 ***/

//  function chai()
//  {
//   let username = "hitesh"
//   console.log(this.username) 
//  }
//  chai() // => undefined // this does not work with function

// const chai = function()
//   {
//  let username = "hitesh"
//   console.log(this.username) 
//  }

// chai() // => undefined // this does not work with function

 
// function chai()
// {
//   console.log(this) //-> it gives global object in node environment
// }
// chai()

// const chai = function()
// {
//   console.log(this) //-> it gives global object in node environment 
// }
// chai()

/******************* Arrow function ***************** */

//declaration

const myfun = () => {

  let username = "hitesh"

 // console.log(this) //-> in this case it gives {} empty object
 console.log(this.username)// => undefined does not work

}

myfun()


/******** Pure Arrow function ******************* */

// const addTwo = (num1, num2) => {

//   return num1+num2

// }

//Implicit return
//Note -> if {} exist then must use return keyword to return the value
//if note then either simply right the returnvalue or wrap it in paranthesis(this is must bcz we not only returs some expression/value we 
//also return object array etc)

// const addTwo = (num1, num2) =>   num1+num2

// const addTwo = (num1, num2) =>  ( num1 + num2 )

const addTwo = (num1, num2) =>  ( {username: "hitesh"})

console.log(addTwo(3,4))

