//object literals - no singleton

// const mysum1 = Symbol("key1")

// let  myobj = {
//   name: "rahul",
//   age: 23,
//   location :'jaipur',
//   email : "hitesh@google.com",
//   [mysum1] : 'mykey',
//   isLoggedIn : false,
//    mysym :Symbol('123')
// }

//console.log(myobj)

//member access

// console.log(myobj.email)
// console.log(myobj['email'])

//console.log(typeof(myobj.mysym))

//symbol as key access

//console.log(myobj[mysum1])

//value manipulate
// myobj.location = "surat"
// console.log(myobj)

// to freeze an object

//Object.freeze(myobj)

// myobj.email ="hsdjh@kjf"
// console.log(myobj)

// myobj.greeting = function(){
//   console.log("i am method");
// }

//console.log(myobj.greeting())
//  let name = 'coll'
// myobj.greetingtwo = function(){
//   console.log(`Hello js user, ${this.name}`);
// }

// myobj.greetingtwo()

/********** Object constructor */

// let tinderUser = new Object()
// //console.log(tinderUser) //{}

// tinderUser.id = '123abvc'
// tinderUser.name = "Sammy"
// tinderUser.isLoggedIn = false

//console.log(tinderUser)


//object nesting

// const regularUser = {
//   email :'abc@call.com',
//   fullName : {
//     userFullname :{
//       fname : 'pihul',
//       lname :'miki'
      
//     }
//   }
// }

//nesting acccess
//console.log(regularUser.fullName.userFullname.fname)

// Object merging

// const obj1 = {
//   1:'a',2:'b'
// }

// const obj2 = {
//   3:'c',4:'d'
// }

// string objects inside on object
// const obj3 = { obj1, obj2}
// console.log(obj3)

// console.log(obj1)
// console.log(obj2)

// const obj3 = Object.assign(obj1,obj2)
// const obj3 = Object.assign({},obj1,obj2)
// console.log(obj3)

// console.log(obj1)
// console.log(obj2)


// using sperad opearator

// const obj3 = {...obj1,...obj2}
// console.log(obj3)

//array of object

// const user = [
//   {id :1,name :'rahup'},
//    {id :1,name :'fgb'},
//     {id :1,name :'rahupjnbxh'},
// ]

//console.log(user[1].name)

// console.log(tinderUser)
// console.log(Object.keys(tinderUser))
// console.log(Object.values(tinderUser))
// console.log(Object.entries(tinderUser))

//console.log(tinderUser.hasOwnProperty('name')) //checking property exist or not

//console.log(Object.getOwnPropertyNames(tinderUser))

//destrructing in objets

const course = {
  name :'js in hindi',
  prize :999,
  courseInstructor :'hitesh'
}

//const {courseInstructor} = course 
//const {courseInstructor: instructor} = course
//console.log(courseInstructor)
// console.log(instructor)


// jSON format
// {
//   "name" :"hitesh",
//   "courseName" : 'js',
  
// }

// [
// {},
// {},
// {}
// ]



/*
(method) ObjectConstructor.create(o: object | null): any (+1 overload)
Creates an object that has the specified prototype or that has null prototype.

@param o — Object to use as a prototype. May be null.

*/
