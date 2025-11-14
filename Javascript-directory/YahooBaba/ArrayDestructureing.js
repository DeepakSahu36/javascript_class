 let user = ["Yahoo baba",23]

// Problem before
/*

let name = user[0]
let age = user[1]

*/

//Solved by Destructuring

let [name,age] = user

// console.log(name,age) //Yahoo baba 23

let user1 = ["Yahoo baba",23]

const [name1,age1,city] = user1
//console.log(name1,age1,city) // Yahoo baba 23 undefined -> due to city is not defined

let user2 = [,,"surat"]

const [name2,age2,city2] = user2
//console.log(name2,age2,city2) //undefined undefined surat -> due to value does not exist


let user3 = [,,"surat"]

const [name3 = "Deepak",age3 = 34,city3] = user3  // setting default value

//console.log(name3,age3,city3) // Deepak 34 surat


let user4 = ["Yahoo",,"surat"]

const [name4 = "Deepak",age4 = 34,city4] = user4
console.log(name4,age4,city4)  // Yahoo 34 surat -> if value exist then default value will be ignored

let user5 = ["Yahoo baba",25,"delhi",["male",1000]]

//let [name5,age5,city5,okay] = user5
// console.log(name5,age5,city5,okay)


let [name5,age5,city5,[gender,salary]] = user5

console.log(name5,age5,city5,gender,salary)

let user6 = ["yahoo baba",25,"surat"]
const [name6,...args] = user6
//console.log(name6,args) //yahoo baba [ 25, 'surat' ]

/********* getting array from function call *******************/


function destructArray([name7,age7,city7]){
  console.log(name7,age7,city7)
}


//destructArray(user6)

//destructArray(["Deepak",23,"Surat"]) //Deepak 23 Surat


function destructArray2(){
//returing an array from function

return ["Deepak",23,"Surat"]
}

   let [name8,age8,city8] = destructArray2()

   console.log(name8,age8,city8)










 















