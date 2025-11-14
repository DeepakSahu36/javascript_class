//Object declaration 2 types -> literal ki taraha  -> constructor ki taraha

//singleton
//object literal -> no singleton
//object constructor -> yes singleton(multiple insatnces)

/* Object literals */

const mysym = Symbol('key1')

const Jsuser = {   //keys are string by default
  name : 'hitesh',
  'full name' : 'hitesh choudhary',
   age: 23,
   email :'hitesh@gmail.com',
   //use symbol as key
    [mysym] : 'mykey',
   isLoggedIn : true,
   lastloggedin : ['Monday', 'Saturday']

}

// console.log(Jsuser) // { name: 'hitesh', age: 23}
// value access 2 ways
// console.log(Jsuser.age) //hitesh
// console.log(Jsuser['name'])
// console.log(Jsuser["full name"])
// console.log(Jsuser[mysym])

//value change 
Jsuser.email = 'hitresch.ai'
//console.log(Jsuser.email)

//to stop override of object property
//Object.freeze(Jsuser)

//adding property dynamically
// Jsuser.city = 'Surat'

// Jsuser.greeting = function(){
//   console.log('i am in Object now ');
// }

//accessing function property /method
// console.log(Jsuser.greeting) //[Function (anonymous)] -> reference
// console.log(Jsuser.greeting())//i am in object now

//case - 1

// let name = 'java'
// Jsuser.greet = function(){
//   console.log(`my name is : ${name}`)
// }
// Jsuser.greet()  // my name is java

//case - 2

// Jsuser.greet = function(){
//   console.log(`my name is : ${Jsuser.name}`)
// }
// Jsuser.greet()  //my name is hitesh


//case - 3 

// Jsuser.greet = function(){
//   console.log(`my name is : ${this.name}`)
// }
// Jsuser.greet()  //my name is hitesh


//************ Object Constructor method ************* */

//singleton banta hai

// const  tinderUser = new Object();
// //console.log(tinderUser) //{}

// const tinderUser = new Object({name: 'hitesh',age: 23})
// console.log(tinderUser) //{name: 'hitesh',age: 23}

//lets practise with object literals

const tinderUser = {}

//adding properties dynamically

tinderUser.id = '123abc'
tinderUser.name = 'Sammy'
tinderUser.isLoggedIn = false

//console.log(tinderUser)

const regularUser = {
  email :'some@gmail.com',
  fullname : {
    userFullname : {
      firstName : 'hitesh',
      lastName : 'Choudhary',
    }
  }
}
//value access
// console.log(regularUser)
// console.log(regularUser.fullname.userFullname.firstName) //hitesh


//objet Methods 

//merging objects

const obj1 = {1:'a',2:'b'}
const obj2 = {3:'c ',4:'d'}

// using spread opearator (...)
// Object.assign(target,source)

//  Object.assign(obj1,obj2) //it mainpulates target object
//  console.log(obj1)

//  to get new object mixture of another two
//  const ob3 = Object.assign({},obj1,obj2) //no manipulation
//  console.log(ob3)
//  console.log(obj1)


/********** using spread opearator ************** */
// const obj3 = {...obj1, ...obj2}
// // console.log(obj3)


//getting data from database (comes in array of objects)

const user = [
  {
    id : 1,
    email : 'h@EMIAL'
  },
    {
    id : 2,
    email : 'M@EMIAL'
  },
    {
    id : 3,
    email : 'K@EMIAL'
  },
    {
    id : 4,
    email : 'L@EMIAL'
  }
 
]

//value access 
//console.log(user[1].email) //M@EMIAL

//console.log(tinderUser) { id: '123abc', name: 'Sammy', isLoggedIn: false }

// console.log(Object.keys(tinderUser)) //[ 'id', 'name', 'isLoggedIn' ]
// console.log(Object.values(tinderUser)) //[ '123abc', 'Sammy', false ]
// console.log(Object.entries(tinderUser)) //[ [ 'id', '123abc' ], [ 'name', 'Sammy' ], [ 'isLoggedIn', false ] ]

//cheking property exist or not

//console.log(tinderUser.hasOwnProperty('isLoggedIn')) //true

// destructuring of objects 
                                                  
const course = {
  
  courseName : 'Js in hindi',
  price : 999,
  courseInstructor : 'hitesh',
}


//get all properties available in object
// console.log(Object.getOwnPropertyNames(course))

//to get details of an property of object
 //console.log(Object.getOwnPropertyDescriptor(course,'courseName'))
  /*{
  value: 'Js in hindi',
  writable: true,
  enumerable: true,
  configurable: true
} */

  // change in properties
   Object.defineProperty(course,'courseName',{
    value : 'javascript',
    writable : false,
    configurable : false,

  })

  //after change
  // console.log(Object.getOwnPropertyDescriptor(course,'courseName'))
   /*
   {
  value: 'javascript',
  writable: false,
  enumerable: true,
  configurable: false
}

   */

console.log(course) //{ courseName: 'javascript', price: 999, courseInstructor: 'hitesh' }

/************** Destructuring with object *************** */

//value access
//course.courseInstructor

const {courseInstructor : instructor} = course
// console.log(courseInstructor)
//console.log(instructor)

//Api call data(json format)

// {
//   "'name'" : "hitesh",
//   "coursename" : "js in hindi",
//   "price" : 999
// }

// [
// {},
// {},
// {}
// ]
