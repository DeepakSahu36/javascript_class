/************************************* Number *************************** */

//Number is also immutable


//*********************Primitive declaration ***************************//

const score = 100
// console.log(score)  => 100
const all = score.toString() // premitive declation with method call // js temporarily wrap it into an object
// console.log(all)
// console.log(typeof(score))
// console.log(typeof(all))

//************************************ object Declaration ***************************************//

let numObj = new Number(100)
// console.log(numObj)     => [Number: 100]

/**************** tostring() ****************************/
//converts Number inti String

let cnvstr = numObj.toString();
// console.log(cnvstr,typeof(cnvstr)) => 100 string
//converting into string now we can also call string methods

// console.log(cnvstr.length)   => 3

/***************************** toFixed()*************** */
//toget precision value
//syntax toFixed(integer value) range - 0-20, returns string with fixed points
//focus on digits after decimal points

// console.log(numObj.toFixed(2))   => 100.00
 
let val = new Number(100.675977)
// console.log(val.toFixed(2)) // => 100.68 //gives only 2 values after decimal point

// let num = 12.568
// console.log(num.toFixed(3)) => 12.568  //focus digits after decimal point
 
/************************ toPrecision() ******************** */
// value in range 1-21 and returns a string conatiner a number consist either exponential or fixed points
//it precise digits before decimal points as well as after

let otherNumber = 123.8966
// console.log(otherNumber.toPrecision(3))    => 124

otherNumber = 1123.8966
// console.log(otherNumber.toPrecision(3))  => 1.12e+3 //take care of this

let num = 12.568
// console.log(num.toPrecision(3))   => 12.6
// console.log(num.toPrecision(2)) => 13


/*********************** toLocaleString() *********************/
//printing in format

const hundred = 1000000 //looks not good
// console.log(hundred.toLocaleString()) => 1,000,000 //USA standards default
// console.log(hundred.toLocaleString('en-IN')) => 10,00,000 //indian pattern

/*********************** MAX_VALUE and MIN_VALUE ************************/

// console.log(Number.MAX_VALUE) => 1.7976931348623157e+308
// console.log(Number.MIN_VALUE)  => 5e-324

