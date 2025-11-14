
// Array literal

//let myarr = []
//console.log(myarr)=>[]

let myarr = [2, 5, 7, 8]
// console.log(myarr)

//to access array element
//console.log(myarr[1])

// to manipulate element
// myarr[2] = 'kishan'
// console.log(myarr) //[ 2, 5, 'kishan', 8 ]

//array  Constrcutor

//  let arr = new Array()
//console.log(arr) => []


let arr = new Array(2, 4, 6, 8)
//console.log(arr) //[ 2, 4, 6, 8 ]

// Array Methods

//console.log(arr.length)

// arr.push(false)
// arr.pop()

// arr.unshift(0)
// arr.shift()
 
//console.log(arr.includes(6))
//console.log(arr.indexOf(4))
//console.log(arr.indexOf(10)) // -1 id does not exist

// const newarr = arr.join()// adds comma for each element

// const newarr = arr.join('') //to rempve comma

//  console.log(arr)
//  console.log(newarr)
//  console.log( typeof newarr)

// slice , splice

// console.log("A ",arr);
// // const myn1 = arr.slice(1,3) // does not inclkudes last index and does not modifies original array
// const myn1 = arr.splice(1,3) // includes last index and modifies ori8ginal array
// console.log(myn1)
// console.log("B ",arr);


const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

//marvel_heros.push(dc_heros)
//caretes nesting 
// console.log(marvel_heros) /[ 'thor', 'ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
//to access nested elemnt

//console.log(marvel_heros[3][1]) //flash

//to merge
//  const mergedArr = marvel_heros.concat(dc_heros)
// console.log(mergedArr)
// console.log(marvel_heros)

//using spread opearator

const all_heros = [...marvel_heros,...dc_heros]
//console.log(all_heros)

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,8]]]

// const real_array = another_array.flat(1)
// const real_array = another_array.flat(2)

// const real_array = another_array.flat(Infinity)
// console.log(real_array)

// console.log(Array.isArray("hitesh")) // false
// console.log(Array.from("hitesh"))

let score = 1
let score1 =2 
let score2 = 3
console.log(Array.of(score,score1,score2))

