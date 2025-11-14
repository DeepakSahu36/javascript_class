let value  = 3
let negvalue = -value

//console.log(negvalue) // -3

// Arithmetic opeartor

/*

console.log( 3 + 5 ) // 8
console.log( 3 - 5 ) // -2
console.log( 2 * 5 ) // 10
console.log(6 / 2 ) // 3
console.log(5 / 2 ) // 2.5
console.log(7 % 2) // 1 => 
console.log(2 ** 3) // 8 // 2 to the power 3

*/

let str1 = 'hitesh'
let str2 = 'choudhary'
let str3 = str1 + str2
//console.log(str3) //hiteshchoudhary
// Note -> only addition is possible with string
 

//Complex situation

// console.log('1' + 2) //12
// console.log(1 + '2') //12
// console.log('1 '+ '2') //12
// console.log('1' + 2 + 2) //122
// console.log(1 + 2 + '2') //32

/* Note -> if first operand is string then rest whole will b treated as string and if first operand is 
 number then first it will evaluted then convert into string
 Caution -> prefered not to perform such opeartion
 */

//  console.log(+true) //1 -> bad code
//   console.log(+'') //0 -> bad code

  let num1, num2, num3

  // num1 = num2 = num3 = 2 + 5  //this is also messy code
  // console.log(num1) // 7
  //  console.log(num2) // 7
  //   console.log(num3) // 7

  //Increment and Decrement operator

  let gameCounter = 100
  //let game2 = ++gameCounter//Pre-increment ( first increase the value then use)

   console.log(gameCounter) //101
  console.log(game2) //101 

 let game2 = gameCounter++ //Post-increment ( first use then increment )
  console.log(gameCounter) //101
  console.log(game2) //100
// same for --operand and operand-- works
