// Before ES6

// Example = 1


/*


let name = "Yahoo baba"
let age = 23


let obj = {
  name : name,
  age : age
}

//console.log(obj,obj.name,obj.age)

*/

// Example - 2(ES6)

/*


let name = "Yahoo baba"
let age = 23


let obj = {
  name, // due to variable and properites have same name 
   age
}

console.log(obj,obj.name,obj.age)


*/

// Use variable as a property name

/*


let n = "name"

let mysym = Symbol("233")

let obj = {
  [n] : "Yaho",
  age : 23,
  call : Symbol("67"),
  [mysym] : "678"
}

console.log(obj,obj[n],obj.age,obj.call,obj[mysym])


// -> this use used when use symbol as a rpoperty

*/

// Example - 3 (ES6)
/*

let n = "full"
let sym = Symbol("key")

let obj = {
  [n + "Name"]: "Yahoo baba",
  age : 23,
  [sym] : "key1"

}

console.log(obj,obj[n + "Name"],obj.fullName,obj[sym]) // -> Symbol as a property can not access as fullName accessed

*/

//Example -4 (ES6) -> New And old methd add syntax


/*
let obj = {
name : "Yahoo",
detail: function(){
  console.log(`My name is ${this.name}`);
  
}, //old way
show(pipi){
   console.log(`My name is also  ${this.name} but i am new ${pipi}`);
},

"detail Show"(){ //for big Name if you want
  console.log("or kya loge bhai")
}

}

//access methods

// obj.detail()
// obj.show("miki")
//obj["detail"]()
//obj["detail Show"]()

*/

// Example -5

/*


let name = "Yahoo baba"
let course = "Btech"

function student(name,course){
 return (
  {name,course}
 )
}

console.log(student("Booo","BCS")) // returing object from a function

*/

let fname = "Yahoo"
let lname = "Baba"
let course = "Btech"

function student(fname,lname,course){
  let fullname = fname + "" + lname;
  return {fullname,course}
}
console.log(student(fname,lname,course))






