//Comparison opeartors
//answer comes in true or false

// console.log(5 > 2 ) => true
// console.log(3 < 8 )   => true
// console.log(2 >= 2)   => true
// console.log( 2 <= 3) =>true
// console.log(3 == 3)  =>true
// console.log(2 != 5) true

//for string

// console.log("Deepak" == "deepak")   => false
// console.log("ram" != "Ram")  => true

//now mix
//these operation violates clean code and create confusion
// suggestion -> we have to perform comparison between same data type and for some cases use Strictly compariosn operator(===,!== )

// console.log( "2" > 1)  => true
// console.log( "02" > 1)  =>true //in this  case string converts into number but sometimes not gives predictable results

// console.log(null > 0) => false
// console.log(null == 0) => true
// console.log(null >= 0)  => true // not giving predictable result so not prefer to do

// console.log(undefined > 0) => false
// console.log(undefined > 0)  => false // not giving predictable result so not prefer to do
// console.log(undefined > 0) => false

//use strictly comparison for some cases
// console.log("2" === 2) => false 
// console.log( 1 !== "1")  => true 

/*
Summary
-> Always compare with same data type
-> mix data types creates confusion(dees not gives predictable result)
-> use strictly comparison operator

*/


