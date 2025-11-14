
// constructive declaration
const num1 = 12
const num2 = 2.5
const num3 = -2

// object type declaration

const balance = new Number(100)
//console.log(balance) //[Number: 100]

//console.log(balance.toString()) //'100' => string me convert karta hai

const number = 23.890788
console.log(number.toFixed(2)) // works on number of digits after decimal points (0- 20) returns a string


//console.log(number.toPrecision(3)) //23.9 // works on number of digits after decimal as well as whole digits points (1 - 21) returns a string
//console.log(number.toPrecision(2)) //24
//console.log(number.toPrecision(1)) //2e+1

const hundreds = 1000000
// console.log(hundreds.toLocaleString())//1,000,000 => default usa standard
// console.log(hundreds.toLocaleString('en-in')) //10,00,000 (indian number system)

// console.log(Number.MAX_VALUE)
// console.log(Number.MIN_VALUE)

// console.log(Number.MIN_SAFE_INTEGER)
// console.log(Number.MAX_SAFE_INTEGER)

/************* Maths ****************** */

//console.log(Math)//shows Math object in browser
//console.log(Math.abs(-4)) //4 => changes negative into positive

// console.log(Math.round(4.3)) //4
// console.log(Math.round(4.6)) // 5

// console.log(Math.ceil(4.7))  //5
// console.log(Math.floor(4.9)) // 4

// console.log(Math.sqrt(5)) //2.23606797749979
// console.log(Math.pow(2,8)) //256

// console.log(Math.min(12,7,345,89)) //7
// console.log(Math.max(12,7,345,89)) //345


//console.log(Math.random()) //gives random values range (0-1)

//console.log(Math.floor(Math.random()* 10) + 1)

//to get into range

let max =  150  //20
let min =  100 // 10

// console.log(Math.floor(Math.random() * (max - min + 1)) + min)








