//Scope
//scope starts with this keywords var, let  ,const

/* let a = 10
var b = 20
const c = 30 
console.log(a) //=>10
console.log(b) //=>20
console.log(c) //=>30

Note -> these three keywords does the same thing then what is the need of let and const
-> in the earliar stage of js var (keyword was used to create a varible but it was not supports block scope -> lets understand the 
what the block scope says)

*/

//Syntax - {} -> what ever inside this can not be accessed outside //it used in function definition control flow statemts 



if (true) {  //here we put all the three variable declartion in the scope
  let a = 10
//var b = 20
b = 20//if we not use keyword then it will treated as  var //can create problem
const c = 30 

}

//console.log(a)  // =>  a is not defined 
//console.log(b)  // => 20(here we can access outside the scope . so var overrides block scope  this will create problem)
//console.log(c)  // => c is not defined

/* ********* Summary ******************* */
/**************************** var   *****************************   */
 //var //->overrides block scope,can be reinitialize and redclaration

//  var call = 20
//  call = 90
//  var call = 30 //redeclaration allowes cwith same name
//  call = 70
//  console.log(call)

/*{
  var ted = 30
}

ted = 90
console.log(ted)// => 90 allowes outside scope initialization
*/

/* ************************** let  ***********************************   */

// -> maintains scope property
/*
{
   let best = 20
 }

 console.log(best) -> best is not defined
 */

 //

 // -> No redeclaration

/* let a = 10
 let a =20

 does not allows

 */

 // -> allows reinitialization

 /* let b = 10
  b = 30
  */


  /*************************** const ******************************************* */

  // -> maintains scope property

  /*
{
    const bc = 20
 }

 console.log(bc) -> bc is not defined
 */

  // -> No redeclaration

/* const a = 10
 const a =20

 does not allows

 */

 // -> No reinitialization

 /* const b = 10
  b = 30
  */

  //*************** scope appearance **************** */
  //-> control flow statement(conditiuonal stm, looping stm)
  //-> function
//nesting scope inner can access outer variable but outer can not

  // function one()
  // {
  //   const username = "hitesh"
  //   function two(){
  //     const website = "youtube"
  //     console.log(username)
  //   }
  // //console.log(website) ->> website is not defined
  //  // two()

  // }
  // one()


  // if(true)
  // {
  //   const username = "hitesh"

  //   if(username === "hitesh")
  //   {
  //     const website = "youtube"
  //     console.log(username + website)
  //   }

  //  // console.log(website) // ->  website is not defined

  // }
  //console.log(username) =>username is not defined






