// Number -> numerical data

/**** Number literal  */

// let nbr = 12
// let nbr1 = -12
// let nbr3 = 3.78
// console.log(nbr3)
// console.log(typeof nbr3)

// ****** Number Constructor ******/

// let nbrobj = new Number()
// console.log(nbrobj) // [Number: 0]
//console.log(typeof nbrobj) //object

// let nbrobj2 = new Number(23)
 //console.log(nbrobj) //[Number: 23]

 //********* number methods *********** */

 //console.log(nbrobj2.toString()) // coverts number into string

//  let nbrobj2 = new Number(23)
// console.log(nbrobj2.toFixed(2))//23.00 -> percioses decimal number after the decimal point

// let otherNumber = 23.896

/*
console.log(otherNumber.toPrecision(3)) //23.9
console.log(otherNumber.toPrecision(2)) //24
console.log(otherNumber.toPrecision(1)) //2e+1

*/

// let n1 = 1000000

//console.log(n1.toLocaleString()) //1,000,000-> bases onus standard
//console.log(n1.toLocaleString('en-IN')) // 10,00,000

// let n3 = 25.00
// console.log(n3.toExponential(1)) //2.5e+1

// let n2 = 78053
//console.log(n2.valueOf()) // 78053 -> returns the premitive value of the number

// console.log(Number.MAX_VALUE)
// console.log(Number.MIN_VALUE)
// console.log(Number.MAX_SAFE_INTEGER)
// console.log(Number.MIN_SAFE_INTEGER)
// console.log(Number.POSITIVE_INFINITY)
// console.log(Number.NEGATIVE_INFINITY)
//Number.isNaN(value) => check if the value is NaN(not a number)
//console.log(Number.isInteger(2.56)) //false -> checks if the value is  an integer
//Number.isSafeInteger(value) // with in range (2 power 53- 2 power 53 -1)
//console.log(Number.parseFloat("23.667bjh")) // 23.667
//onsole.log(Number.parseInt('234px')) //234

/****************** maths ********************** */

//console.log(Math) -> its is an Object

//console.log(Math.abs(-67)) // 67 -> converts into positive only 
// console.log(Math.round(4.3)) //4
//console.log(Math.round(4.6))  //5
// console.log(Math.ceil(4.3)) //5
// console.log(Math.floor(4.8)) //4
//console.log(Math.sqrt(7))//2.64
//console.log(Math.pow(2,5)) //32
//console.log(Math.PI) //constant value
// console.log(Math.min(3,6,1,8)) //1
// console.log(Math.max(3,6,1,8)) //8

console.log(Math.random()) //=> gives random value 0-1

console.log(Math.floor(Math.random()*10) + 1)

const min = 10
const max = 20
 console.log(Math.floor(Math.random()* (max - min + 1))+min)
















