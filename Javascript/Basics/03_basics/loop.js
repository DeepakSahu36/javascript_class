//for -> use when number oteration is known in advance // pre- conditional checking loop

//syntax
// for (let i = 0; i < 10; i++) {
//  console.log(i) //=> 0 1 2 3 4 5 6 7 8 9
 
// }

// break -> used to stop and move out from loop
//continue -> used to skip current iteration and jump to next iteration
// for (let i = 0; i < 10; i++) {

//    if ( i == 3)
//    {
   
//     break;->once break encountered nothing will be executed after
//    }
//     console.log(i)  //=> 0 1 2
   
// }

for (let i = 0; i < 6; i++) {

  if ( i == 3)
  {
  
   continue;
  }
  // console.log(i)  //=> 0 1 2 4 5
  
}

//Nesting (works like matrix)
for (let i = 1; i < 3; i++) {

for (let j = 1; j < 3; j++ )
{
 // console.log(`outer : ${i} inner : ${j}`)
}
  
}
/*
outer : 1 inner : 1
outer : 1 inner : 2
outer : 2 inner : 1
outer : 2 inner : 2
*/
// printing array values using loop

let myarr = ["jay", "shree","shyam"]

for (let index = 0; index <= myarr.length; index++) {
  // console.log(myarr[index]);
  
} 
/*=>jay
shree
shyam
*/
//-> there is no bound check in array ,if we print still index <= array.length so it will give last value undefined

/*=>
  jay
shree
shyam
undefined
*/

/*************** while *********************** */
//-> when we don't know number of iteration but we have an expression and we want loop should be iterate still the expression evaluates true
//syntax -> pre- conditional checking loop
// while (condition) {
  
// }

//declaration
let i = 0
while (i<5) {
 // console.log(i)
  i++;
} //=> 0 1 2 3 4

//with array
let arr2 = ["flash","batman","superman"]
let index = 0
while (index < arr2.length) {
  // console.log(arr2[index])
  index++;
  
} //=> flash batman superman

/************* do - while ******************** */
//->post condition checking loop
//-> use when we don't know iteration and weather the condition is true or false loop should iterate only once
//syntax 
// do {
  
// } while (condition);


//declaration

let score = 11

do {
 // console.log(`score is : ${score}`) //->score is : 1(runs at least once)
  score++;
}while(false)