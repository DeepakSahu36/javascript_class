const userEmail = [] //""//"hi@tesh.ai" 

// if(userEmail) //-> here we are not checking anything
// {
// console.log("got user email");

// }
// else{
//   console.log("dont havfe user email");
  
// }
//O/p -> "hi@tesh.ai" -> got user email
//O/p ->"" ->  dont havfe user email
//O/p ->[]  ->got user email
//above we observed sometime its true and sometime false ->Aare kehna kya Chahate ho

//We have some value from be can evaluate

// Falsy Values
// -> false , 0 , -0 ,BigInt 0n,"",null,undefined,NaN -> false

//Truthy Values
// "0",'false'," ",[],{},function(){}->empty function,except all falsy values

//*******  some examples **************** */

// if (userEmail.length === 0) {
//   console.log("Array is Empty") // => Array is Empty
 
// }

const emptyobj = {}

// if( Object.keys(emptyobj).length === 0)
// {
//   console.log("Object is Empty") // => Object is Empty
// }

/*********** interesting ************ */

//false == 0 -> true
//false == ''/ "" -> true
// "" / '' == false ->  true

//** Nullish Coalescing Operator (??) : null undefined */
//sometimes we get  multiple values from databases so to handle this we use this operator

let val1;

//val1 = 5 ?? 10 -> 5
//val1 = null ?? 10 -> 10
//val1 = undefined ?? 15 -> 15
//val1 = null ?? 10 ?? 20 -> in this case when it will gwt first value that is stored and wil not go ahead

//********** Ternary Opeartor (if_else shorthand)*********** */

const icecreamprice = 100
icecreamprice <= 80 ? console.log("less than 80") : console.log("more than 80") //=>more than 80