//Functions
//used for packaging code / data for re-use

//**************** Function Declaration *********** */

function myfun () // () => Parameter list
{
  console.log("D")
  console.log("e")
  console.log("e")
  console.log("p")
  console.log("a")
  console.log("k")
}

//myfun // =>  only name says it is functiojn reference

// To Executes or call
//myfun() //=> fun call //() -> in fun call it is call argument list

// example

// function addTwoNumbers (number1, number2) // no need to give type 
// {
 
//  console.log(number1 + number2)

// }

//addTwoNumbers(3,5) //=> 8
//addTwoNumbers(3,"6") //=> 36 js treated as string and do not checked
// addTwoNumbers(6,'A')  //=>6A

/**** store function result value ********** */

// const result = addTwoNumbers(5,6)
// console.log("Result: ",result)  //=>Result:  undefined -> here function just print the value does not return anything

// right sytax

function addTwoNumbers(num1, num2)
{
  // let ans = num1 + num2
  // return ans
  //return num1 + num2
  return (num1 + num2)
}

/***** Imp ***** 
 code after return keyword will b e not be executed
 i.e return (something)
   console.log("hi9ii") => will not executed
*/

const result = addTwoNumbers(5,6)
// console.log("Result: ",result)   //=> Result:  11

/***************************************************************************************************************** */

// function loginUserMessage(username){
//   return ( `${username} just logged in`)

// }

//loginUserMessage("Shyam") //=>  will not print anything bcz function returns something and we have to store it

// let bolo = loginUserMessage("Shyam")
// console.log(bolo)  //=>Shyam just logged in
// console.log(loginUserMessage("Shyam"))  // =>loginUserMessage("Shyam") // this is also okay

/*/without passing arguments 
//console.log(loginUserMessage()) //=>undefined just logged in
//console.log(loginUserMessage(""))// => just logged in

to control over user experiance we have to use conditional statements
*/


//function loginUserMessage(username){
  // if(username === undefined){
  //   console.log("plz enter your name:")
  //   return // to send out of the scope to compiler

  // }

  // if(!username)
  // {
  //   console.log("plz enter your name:")
  //   return
  // }

  //   return ( `${username} just logged in`) 
  
  //  }

  //  console.log(loginUserMessage())// =>plz enter your name:


  /*********** default value *************** */

  // function loginMessage(username = "shyam")
  // {
  //   return ( `${username} just logged in`)

  // }
  // console.log(loginMessage()) // => shyam just logged in

  /******************* Handle Multiple argument (rest opeartaor) *************************/
  //  function calculateCartPrice(num)
  //  {
   
  //  return num
  //  }

  //  console.log(calculateCartPrice(200)) //=> 200 
   /* in the above case we know only one argumnet the we have to handle but sometimes we get multiple 
   // argument i.e user can enter multiple item into the cart and we have to calculate all the items prize so to ahnd le this 
   //we use rest operator  
   // rest opeartor syntax(...parameter_name) -> it stores all the argument in an aaray and returns that array
   // */

  //  function calculateCartPrice(...num)
  //  {
   
  //  return num
  //  }

   //console.log(calculateCartPrice(200,770,675))  => [ 200, 770, 675 ]

   /************* interview perspective ************** */

   function calculateCartPrice(val1,val2,...num)
   {
   
   return num
   }

   //console.log(calculateCartPrice(200,770,675,300)) //=> val1 = 200, val2 = 770 and rest will handled by Rest operator -> [ 675, 300 ]

   /********************* passing object in function ***************************** */
   
// const user = {
//   username : "hitesh",
//   price : 199

// }

function handleObject(anyobject)
{
  console.log(`Username is : ${anyobject.username} and m price is : ${anyobject.price}`)

}

//handleObject(user) //=> Username is : hitesh and m price is : 199 // note -> sometimes we have to type check price -> prices

//************************** */ passsing object directly *********************************

// handleObject({
//   username :"Shyam",
//   price : 123
// })                        //=>Username is : Shyam and m price is : 123

/*********** Passing array into function *********************** */

// const myArr = [200,300,400,500]

function returnSecondvalue(getarray)
{
  return getarray[1] //pass index number 
}

// console.log(returnSecondvalue(myArr)) => 300

//**********passing array directly

// console.log(returnSecondvalue([200,300,400,500])) => 300

//********************* Function expresssion declaration ****************** */

const funStore = function(num){

  return (num+1)

}

console.log(funStore(5)) //=> 6



 

