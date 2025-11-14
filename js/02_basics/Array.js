// Array

const myarr = [ 0, 1, 2, 3 ,4, 5] // inside array can have diifferent values

//console.log(myarr)//whole array print

//value access
//console.log(myarr[3]) //3
//value manipulate
//myarr[2] = 'true'
//console.log(myarr) //=>[ 0, 1, 'true', 3, 4, 5 ]
//console.log(myarr[2] - 1) //3 => pointer arithmatic
//array are resizable in nature
// when we peroform copy operation in with it preferes shallow copy(same reference)/deepcopy(difference reference)

// const ar = []
// console.log(ar) //[]

// Array object declation

const arr = new Array(1,3,5,6)
console.log(arr) // 1, 3, 5, 6 ]

//Array methods

//-> push() adds en element at the end of the array

arr.push('8')
// console.log(arr) //[ 1, 3, 5, 6, '8' ]

//pop() -> removes an element from the end of the array

arr.pop()
//console.log(arr) //[ 1, 3, 5, 6 ]

arr.unshift(12)      //adds element at the start of the array
//console.log(arr)  //[ 12, 1, 3, 5, 6 ]

arr.shift()          // removes element from start
//console.log(arr)  //=> [ 1, 3, 5, 6 ]

//console.log(arr.includes(4)) //=> false //finding in array results in boolean

//console.log(arr.indexOf(4)) //-1 (means nothing)
//console.log(arr.indexOf(5)) //2

//joins all the values and converts into string and returns

// console.log(arr.join(' ')) //1356

//console.log(typeof arr.join(''))  //string

// slice, splice

// const myn1 = myarr.slice() //returns an section of an array with modify original
// console.log(myn1) //[ 0, 1, 2, 3, 4, 5 ]

// const myn1 = myarr.slice(1,5)
// console.log(myn1)  //[ 1, 2, 3, 4 ] //excludes last index

// const myn1 = myarr.splice(1,3) //splice manipulates original array
// console.log(myn1)  // [ 1, 2, 3 ]
// console.log(myarr) // [ 0, 4, 5 ] 

/********* splice real use case ******** */

//syntax splice(start,deleteCount, ...items)

//  myarr.splice(2,1,99) // 2nd index se 1 item hatao, 99 daalo
 //console.log(myarr) //[ 0, 1, 99, 3, 4, 5 ]


const marvel_heros = ['thor', 'ironman', 'spiderman']
const dc_heros = ['superman', 'flash', 'batman']
const abk = [1,3,5]

//marvel_heros.push(dc_heros)

//console.log(marvel_heros) //[ 'thor', 'ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
//acces value

//console.log(marvel_heros[3][1]) //=>flash //becasue of nesting array

//to concate array(add)
// marvel_heros.concat(dc_heros)
// console.log(marvel_heros) ///it works same as push()

//for best results ->concate adds arrys  and returns a new array so we have to store it

 const allheros = marvel_heros.concat(dc_heros) 
 console.log(allheros)

//best way to add using spread operator(...)

// const heros = [...marvel_heros, ...dc_heros]
// console.log(heros) //[ 'thor', 'ironman', 'spiderman', 'superman', 'flash', 'batman' ]

const an_arr = [1,2,3,[4,5,6],7,[8,9,[12,24]],78] //to bring in one array

const real_arr = an_arr.flat(2) //depth ->default Infinity
// console.log(real_arr)

//convert data in array
//Array.from() -> iterable yaa array like ko array banata hai

//console.log(Array.isArray('hitesh'))//false
//console.log(Array.from('hitesh')) //[ 'h', 'i', 't', 'e', 's', 'h' ]
//console.log(Array.from({name:'hitesh',age: 23})) //returns []

/* object have properties which is combination keys and values so we have to mention either we want keys array or values or properties  */
//like this 

const obj = {                                             
  name : 'hitesh',
  age : 23,
  isLoggedIn : true
}

// const rk = Array.from(Object.keys(obj))
const rk2 = Object.keys(obj)
//console.log(rk2)

//console.log(Object.entries(obj)) //[ [ 'name', 'hitesh' ], [ 'age', 23 ], [ 'isLoggedIn', true ] ]
//console.log(Object.keys(obj))  //[ 'name', 'age', 'isLoggedIn' ]
//console.log(Object.values(obj))  //[ 'hitesh', 23, true ]

//convert multiple values into array

let score1 = 100
let score2 = 200
let score3 = 300

//console.log(Array.of(score1,score2,score3)) // [100,200,300]

 //find() -> pehle matching element return karta hai

 let nums = [1,3,5,8]
 //console.log(nums.find((n)=> n>4)) //5
//console.log(nums.findIndex((n)=> n>4)) //index:2

//Filtering and trasnforming
//filter() -> filterred array return karta hai

let filteredArr = nums.filter((n)=>n>4)
//console.log(filteredArr) //[ 5, 8 ] => does not manipulates original array

//map() => har element pe function apply karke naya array banata hai

let double = nums.map(n => n*2)
//console.log(double) //[ 2, 6, 10, 16 ]=> does not manipulates original array
// console.log(nums)


//reverse() ==> array ko ulta kar deta hai

 nums.reverse()
//console.log(nums) //[ 8, 5, 3, 1 ] => manipulates array


// sort()-> alphabetical yaa custom  compare function se sort karta hai (manipulates array)

let nums2 = [4,2,10,1]
nums2.sort() //default is string sort
//console.log(nums2) //[ 1, 10, 2, 4 ] =>wrong order

nums2.sort((a,b)=>a-b) //takes call back
//console.log(nums2) //[ 1, 2, 4, 10 ]

//forEach()=>har element pe kuch opeartion karta hai loop ki taraha but new array return nai karta array manipulates nai hota
//break/continue use nai kar sakte

// nums.forEach(n => console.log(n*3))
//works on individual element  24 15 9 3


//toString() -> array ko comma- separated string me convert karta hai only
//console.log(names.toString())

/* join() => array ko string me convert karta hai but wo separator need rakhta hai element ko separate karne ke liye(defaultis(,))
but ham apne separator v de sakte hai

*/

//every() => kya har element condition satisfy karta hai

let res = [2,4,6].every( n => n%2 === 0)
//console.log(res) //true

//some() => kya koi v element condition satisfy karta hai

res = [1,3,4].some(n => n%2 === 0)
//console.log(res) //true


console.log("start")
try{
  
console.log(num)
}catch(error){
 console.log(error)
}

console.log("end")
