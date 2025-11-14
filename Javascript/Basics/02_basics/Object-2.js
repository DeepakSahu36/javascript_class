//Object Constructor declaration( singleton)

const tinderUser = new Object()
// console.log(tinderUser) => {} // empty object

const tinderUser2 = {}
 //console.log(tinderUser2) //=> {} // empty object

/* no internal difference difference */

/*********** assigning properties into empty object ************ */

tinderUser2.id = "123aqvh"
tinderUser2.name = "deep"
tinderUser2.isLoggedIn = false

// console.log(tinderUser2)  => { id: '123aqvh', name: 'deep', isLoggedIn: false }

/************ object inside object ************************ */

const regularUser = {
  email : "somegmail.com",
  fullname : {
    userFullName :{
             firstname : "hitesh",
             lastaname : "Choudhary"
    }

  }

}

/******************** value access ********************** */
//console.log(regularUser.fullname) =>{ userFullName: { firstname: 'hitesh', lastaname: 'Choudhary' } }
// console.log(regularUser.fullname.userFullName.firstname) =>hitesh


/* **********  combining objects *******************/

const obj1 = {1:"a",2:" b"}
const obj2 = {3:"c", 4:"d"}

// const obj3 = { obj1, obj2 }
//console.log(obj3) => { obj1: { '1': 'a', '2': ' b' }, obj2: { '3': 'c', '4': 'd' } } //its not conatinate it creates nesting

// const obj3 = Object.assign(obj1,obj2) //bad concatination

//console.log(obj3) => { '1': 'a', '2': ' b', '3': 'c', '4': 'd' } //correct syntax
/* with this object.assign adds two or objects and returns a modified object that store in target object
i.e Object.assign(target,source) // here traget in first object so to handle this we take an {}(empty object as a target object)
*/

//const obj3 = Object.assign({},obj1,obj2) //treating {} -> as a target  and rest -> source
//console.log(obj3) => { '1': 'a', '2': ' b', '3': 'c', '4': 'd' } // good concatination

/********* Object concatinate using spread operator ********** */

const obj3 = {...obj1, ...obj2}
//console.log(obj3) =>{ '1': 'a', '2': ' b', '3': 'c', '4': 'd' }

/*********** data coming from data Base ********************* */
//from dataBase data always comes in the form of Array Of Objetcs

const users = [

  {
    id:1,
    email :"abc@gmail.com"
  },
  {
    id:2,
    email:"wxy@gmail.com"
  }
]

// value access
// console.log(users[1].email) =>wxy@gmail.com

/**********  Some object methgods (important)*****************/

//Object.entries() -> converts whole object into array and each propery into a sub aray

//console.log(Object.entries(tinderUser2)) =>[ [ 'id', '123aqvh' ], [ 'name', 'deep' ], [ 'isLoggedIn', false ] ]

//Object.keys() -> converts all keys into array

// console.log(Object.keys(tinderUser2))  => [ 'id', 'name', 'isLoggedIn' ]


//Object.values() -> converts all values into array
// console.log(Object.values(tinderUser2))  => [ '123aqvh', 'deep', false ]

//property check(hasOwnProperty(property_name))

console.log(tinderUser2.hasOwnProperty('isLoggedIn')) //=>true (returns boolean value)



/*********** Destructuring in Objects ********** */

const course = {
  coursename : "js in hindi",
  price :"999",
  courseInstructor : "hitesh"
}

//console.log(course.courseInstructor) => hitesh // if we have to access the value multiple time we have write course.courseInstructor again and again to override

// const {courseInstructor} = course
// console.log(courseInstructor) //=> hitesh 

//we can also modify it

const {courseInstructor:instructor} = course
//console.log(instructor)  // => hitesh

/************ APIS *************************/
 
//Json Format 
//in this format values store like object but object has Own name and here keys must have to write within double coats

/* {
    "name" : "hitesh",
    "age"  : 23,
    "isLoggedIn" : true
 }
*/

//Array of Object format
/*
[
  {},
  {},
  {}
]
  */
