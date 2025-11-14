//Dates

let mydate = new Date()

// console.log(mydate)  // => 2025-05-26T09:28:11.708Z ( not understandable format)

// console.log(mydate.toString())  //=> Mon May 26 2025 14:59:47 GMT+0530 (India Standard Time)

// console.log(mydate.toLocaleDateString())  // => 5/26/2025

// console.log(mydate.toDateString())   // => Mon May 26 2025

// console.log(typeof(mydate)) // => object

/********************* for Specific date inputs ******************** */

// let myCreatedate = new Date(2023,0,23) // in javascript month starts from 0
// console.log(myCreatedate.toLocaleDateString())
// console.log(myCreatedate.toDateString())

//let myCreatedate = new Date(2023,0,23,11,23)  //with time
// // console.log(myCreatedate.toLocaleDateString())
// console.log(myCreatedate.toLocaleString())

// let myCreatedate = new Date("2025-01-12") // YY/MM/DD format
// console.log(myCreatedate.toLocaleString())

 let myCreatedate = new Date("01-14-2024")
// console.log(myCreatedate.toLocaleString())

/********************** Time Stamps *********************************** */

let myTimeStamp = Date.now()
// console.log(myTimeStamp)  // => 1748252936140(miliseconds value)
// console.log(myCreatedate.getTime()) // => converting date into miliseconds

// ///covert date into seconds fromula
//console.log(Math.floor(Date.now()/1000))

//to access other values
let newDate = new Date()
///console.log(newDate.getDay()) // => 1- 7 (weekDays)
//console.log(newDate.getMonth() + 1) // 0 - 11 (month)

// `${newDate.getday()} and the time `

newDate.toLocaleString('default', {
  weekday:"long",
})




