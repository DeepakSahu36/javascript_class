let user = {
  name: "Yahoo baba",
  age: 25,
};

//problem
/*

let name = user.name
let age = user.age
console.log(name,age)

*/

// Object Destructuring

let { name, age } = user; // variable name should be same with the properyty  name

//console.log(name,age)

let user1 = {
  userName :"",
  userAge : 26,
  userCity : "Surat"
};

/*

let {userName,,userCity} = user1 // => this is not allowed in object
console.log(userName,userAge,userCity)

*/

// let {userName : name1, userAge: age1, userCity : city} = user1 // -> alliasing

//console.log(name1,age1,city)

let {userName = "Srikant",userAge,userCity}= user1 // default value not allowed in object destructuring
console.log(userName,userAge,userCity)

//...spread opearator use case

// const arr3 = [...arr1,...arr2]
// const obj3 = {...obj1,...objj2}


//const arr3 = arr1 // it will be share same reference
//const arr3 = [...arr1] // No copy craetes another array having different reference



