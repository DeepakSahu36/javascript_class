// Date

let myDate = new Date()
//console.log(myDate) //2025-08-04T06:10:26.334Z
//console.log(myDate.toString()) //Mon Aug 04 2025 11:41:59 GMT+0530 (India Standard Time)
//console.log(myDate.toLocaleString()) //8/4/2025, 11:42:40 AM
// console.log(myDate.toDateString()) //Mon Aug 04 2025
//console.log(myDate.toLocaleDateString()) //8/4/2025
// console.log(myDate.toTimeString()) //11:45:16 GMT+0530 (India Standard Time)
//console.log(myDate.toLocaleTimeString()) //11:45:42 AM

//console.log(typeof myDate) //object

/************** to create specific date */
// let myCreatedDate = new Date(2023,0,23) // month starts form 0 in js Date object
//console.log(myCreatedDate.toDateString()) //Mon Jan 23 2023

// let myCreatedDate = new Date(2023,0,23,5,7)
//console.log(myCreatedDate.toLocaleString()) //1/23/2023, 5:07:00 AM

// let myCreatedDate = new Date("2023-02-13")
// console.log(myCreatedDate.toLocaleString())

let myCreatedDate = new Date("01-12-2024")
// console.log(myCreatedDate.toLocaleString())

// for time stamp

let myTimestamp = Date.now()
// console.log(myTimestamp)
// console.log(myCreatedDate.getTime())

//to convert into seconds

//console.log(Math.floor(Date.now()/1000))

// method of dates

// console.log(myDate.getDate())//4

// console.log(myDate.getDay()) //1
// console.log(myDate.getMonth()+ 1)

//customise date format

let newdate = new Date()
newdate.toLocaleString('default',{
  weekday:'long'
})

console.log(newdate.toDateString())




