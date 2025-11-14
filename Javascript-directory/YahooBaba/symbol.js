
// to store an unique value

let mysym = Symbol("Hello")
// console.log(mysym)
// console.log(mysym.description)

//using symbol as a key

let age = Symbol("age");

let user = {
  name : "Yaho baba",
  class : "Btech",
  //[age] :25
}



// defininig outside 

user[age] = 34
//console.log(user)

user["piki"] = "miki"

//console.log(user)

// applying loop

// for (const key in user) {
//  console.log(key)

// } //for in loop does not includes symbol

/**********  Converting object into  JSON *******************/

console.log(JSON.stringify(user)) //it removes symbol




