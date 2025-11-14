// array
//array element can have multiple type
//array is resizable


const ar = [] //empty array 
 console.log('empty: ',ar) //=> []

let myArr =  ["deepak",true,23]

// console.log(myArr[0])// => value access from array

let myArr2 = myArr
myArr2[1] = false
//console.log(myArr) => [ 'deepak', false, 23 ] // array follows shallow copy ( properties shares the same reference points)

// Note -> deep copy is a copy of objct whose properties do not shares the same reference point

// Array object declaration

const myar = new Array(1,2,3,4)
//console.log(myar)// => [ 1, 2, 3, 4 ]

//Array Methods

const myA1 = myArr.slice(1,5)
//console.log(myArr)
//console.log(myA1) // => [2,3,4,5]

const myA2 = myArr.splice(2,6)
//console.log(myArr) //=> [1,2] -> splice manipulates tge original array
//console.log(myA2) //=>[3,4,5,6,7,8]

myArr.push(5)
//console.log(myArr) // =>[ 'deepak', false, 23, 5 ] adds an element at the end of the array

myArr.pop() // no argument please
//console.log(myArr) // =>[ 'deepak', false, 23 ] remove last Element

myArr.unshift(9)
//console.log(myArr) //=>[ 9, 'deepak', false, 23 ] adds an element at first //first it shifts all the elements then adds

myArr.shift()
//console.log(myArr) //=>[ 'deepak', false, 23 ] removes an element from first


//console.log(myArr.includes(23))  // => true //answer type boolean//used to check elements exist or not

//console.log(myArr.indexOf(false)) //=> 1

const newArr = myArr.join() // binds all the element and converts into string
// console.log(myArr)
// console.log(typrnewArr)

// console.log(Array.from("deepak"))


// Array concatinate

//const A1 = ["deepak", false ,67]
//const A2 = [2,true,"shyam"]
//const A3 = ["rahul",6,false]
//const allArr = A1.concat(A2,A3)
//console.log(allArr) //returns a new array
//console.log(allArr.indexOf(2))

//concatinate using spread operator(...)
//const allAr = [...A1, ...A2]
//console.log(allAr)
//console.log(allAr.indexOf(2))


/*
Array.from() -> converts iterable objects(string,set ,map,argumrnt) into real array 
//console.log(Array.from([s,s1,s2]))//input like iterable object to satisfy the definition

Array.of()  -> creates a new array from a set of arguments regardless its type and count
console.log(Array.of(s,s1,s2))

********************** most important********************

const a = new Array(3); // create empty array with length 3
console.log(a)     =>[ <3 empty items> ]

const b = Array.of(3); //creates array with one element
console.log(b) => [3]

*/


//Array Nesting bring into one array

const a1 = [ 1,2,3,[4,5,6],7,[8,9,[10,11,12]]]
//console.log(a1)
const allflat = a1.flat(Infinity)
//console.log(allflat) => [1,2,3,4,5,6,7,8,9,10,11,12]


// Convert collected into array(data scraping)
// to know which type of its use .isarray()

//console.log(Array.isArray("Deepak"))//=>false
//now convert
//console.log(Array.from("Deepak")) // => ["D","e","e","p","a","k"]

/*console.log(Array.from({
  name : "Deepak",
  age : 23,
  isLoggedIn : true
})) // => [] result is empty bcz it can only convert the iterable data
*/

//in this case data is pure object so we can use
//obejct method

const objt = {
  name : "Deepak",
  age : 23,
  isLoggedIn : true
}

//console.log(Array.from(Object.entries(obj))) =>[["name","Deepak"],["age",23],["isLoggedIn",true]]
//for keys:
//console.log(Array.from(Object.keys(obj))) => ["name","age","isLoggedIn"]
//for valuedls
//console.log(Array.from(Object.values(obj))) =>["Deepak",23,true]


/* In object way */
const arr2 = Object.entries(objt);
//console.log(arr);=>
/*
[
  ["name", "Deepak"],
  ["age", 23],
  ["isLoggedIn", true]
]
*/
//for values
const arr = Object.values(objt);
//console.log(arr); => ["Deepak", 23, true]

const arr1 = Object.keys(objt);
//console.log(arr); //=>["name", "age", "isLoggedIn"]


let obj = {
  name : "Deepak",
  age : 23,
  isLoggedIn : true,
}

 let neArr = Array.from(Object.entries(obj)) 

 //console.log(neArr)  // => [ [ 'name', 'Deepak' ], [ 'age', 23 ], [ 'isLoggedIn', true ] ]
 //console.log(neArr.flat(Infinity))  // => [ 'name', 'Deepak', 'age', 23, 'isLoggedIn', true ]

 
// set of variables into array

let score1 = 10
let score2  = 29
let score = 35

const arrk = Array.of(score1, score2, score) //.of works same as .from but it allows multiple individual values
//console.log(arrk) =>[10,29,35]


/* no internal difference between this two declarations */
const ak = []
// console.log(ak)
const mk = new Array()
// console.log(mk)


