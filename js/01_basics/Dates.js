// Dates

let myDate = new Date()

// console.log(myDate)  //2025-06-21T17:36:27.572Z

// console.log(typeof myDate) //Object

// console.log(myDate.toString())    //Sat Jun 21 2025 23:02:21 GMT+0530 (India Standard Time)
// console.log(myDate.toLocaleString())  // 6/21/2025, 11:02:21 PM
// console.log(myDate.toDateString())    // Sat Jun 21 2025
// console.log(myDate.toLocaleDateString()) // 6/21/2025

// console.log(myDate.toISOString())  //2025-06-21T17:34:57.496Z
// console.log(myDate.toJSON())       //2025-06-21T17:34:57.496Z

//for specific date

// let myCreatedDate  = new Date(2023, 0, 23) //months starts from 0
// console.log(myCreatedDate.toDateString())


// let myCreatedDate  = new Date(2023, 0, 23, 5,3)
// console.log(myCreatedDate.toLocaleString())  //1/23/2023, 5:03:00 AM


//spacific format
// let myCreatedDate  = new Date('2023-01-14') 
// console.log(myCreatedDate.toLocaleString())  //Sat Jan 14 2023

 let myCreatedDate  = new Date('01-23-2008') 
// console.log(myCreatedDate.toLocaleString()) //1/23/2008, 12:00:00 AM

let myTimeStamp = Date.now()
//console.log(myTimeStamp) //1750527968516(miliseconds)
//console.log(myCreatedDate.getTime()) //1201026600000(miliseconds)

//convert into seconds

//console.log(Math.floor(Date.now()/1000)) //1750528149 (seconds)

let newDate = new Date()
// console.log(newDate.getMonth() + 1)
// console.log(newDate.getDay() + 1)


newDate.toLocaleString('default',{
  weekday:'long',
})




