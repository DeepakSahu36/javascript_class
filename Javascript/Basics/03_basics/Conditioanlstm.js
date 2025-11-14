//if

//syntax
//  if ( expression )  //->if the expression is exalutes true then code code inside scope will be executed
//  {
//   //code
//  }

 //declaration 

//  if(-98)  //=> ===(strict equal compare the value as well as datatypes)
//   {
//   console.log("executed") // no output bcz we have nothing outside

//   }

  //0,false -> false
  //true,+ve,-ve -> true

  /************ if_else **************** */
  //says if part will not executed then else part will be executed
  /* syntax  -> if ( expression )
              {
                //code
              }
              else{
                //code
              }
*/

//declaration
// const temperature = 41

// if (temperature >= 50) //->expression failse//false
// {
//   console.log("temperature is high")
// }
// else{
//   console.log("temperature is low") //=> temperature is low
// }

// //

const balance = 1000

  // if ( balance < 500 ) console.log("test"); //-> if only  one line to return then don't need {}->implicit scope
  // else console.log("fail")  //same for else 

  /************ Nesting ****************** */
//to handle multiple conditions

// if (balance < 500 )
// {
//   console.log("less than 500")
// }
// else if(balance < 750 ){
//   console.log("less than 750")

// }
// else if(balance < 900 ){
//   console.log("less than 900")

// }
// else{
//   console.log("kya bol rahe ho yaar") 
// }

//real worls example

const userLoggedIn = true
const debitCard = true
const loginfromgoogle = false
const loginfromEmail = true
 
if (userLoggedIn && debitCard  ) {
  console.log("Allow to buy course"); //=>Allow to buy course
  
}

if(loginfromEmail || loginfromgoogle)
{
  console.log("you are loggedin") // => you are loggedin
}

