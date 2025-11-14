const { parse } = require("postcss");

let value1 = "33"
// console.log(typeof score)
// console.log(score)

// let myNumber = Number(score)
// console.log(myNumber)
// console.log(typeof (myNumber))  //vice versa alos allowed

let value2 = "12ab"
// let cnum = Number(pass)
// // console.log(cnum) // => NaN(special value for undefined and non representable values)
// console.log(typeof(cnum))  => number

let value3 =  null;
// let cv = Number(value3);
// console.log(cv)   => 0
// console.log(typeof(cv))  => number


let value4 =  undefined;
// let cv = Number(value4);
// console.log(cv)   => NaN
// console.log(typeof(cv))  =>  number

let value5 = false
//  let cv = Number(value5);
//  console.log(cv)       => 0 = flas and 1 =  true
// console.log(typeof(cv))  =>number

let v = ""
// let vc = Number(v)
// console.log(vc) => 0

/* summary
// "33" => 33
//"33abc" => NaN
// true => 1, false => 0
//"" -> 0

*/

//Conversion in Boolean
let loggedIn = 1
// let booleancnv = Boolean(loggedIn)
// console.log(booleancnv)  => true for 0 => false
// console.log(typeof(booleancnv))


let loggedString = "htesh"
//  let booleancnv = Boolean(loggedString)
//  console.log(booleancnv)  => true if emptyString(  ""  ) comes then =>( "" ) false
//  console.log(typeof(booleancnv))

//Summary  
// 1 => true, 0 => false
// "" => false
// "hitesh" => true

//String Conversion

let someNumber = 33
// let stringNumber = String(someNumber)
// console.log(stringNumber)    => 33
// console.log(typeof(stringNumber)) => string

let some2= undefined;
// let stringNumber = String(some2)
// console.log(stringNumber)      => undefined
// console.log(typeof(stringNumber))  =>string

let  some3 = null;
// let stringNumber = String(someNumber)
// console.log(stringNumber)
// console.log(typeof(stringNumber))

let some4  = true;
// let stringNumber = String(some4)
// console.log(stringNumber)     => true and false => false
// console.log(typeof(stringNumber))  => string


/*  Summary

33 => "33"
undefined => undefined
null => null
true => true, false => flase

*/


/*

parseInt("42");          // 42
parseInt("42px");        // 42  ✅ stops at non-digit
parseInt("3.14");        // 3   ✅ only integer part
parseInt("010");         // 10
parseInt("101", 2);      // 5   (binary -> decimal)
parseInt("A", 16);       // 10  (hex -> decimal)
parseInt("Hello");       // NaN

parseFloat("3.12px")  //3.12
let value = parseFloat("3px") // 3
  console.log(typeof(value))



  isNaN()  => isNaN("abc") → true


*/
  


