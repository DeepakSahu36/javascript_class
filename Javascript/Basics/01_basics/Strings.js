//******************************* Strings **************************** */

//Primitive String Declaration
let dec1 = "hitesh" //using double coats ""
let dec2 = 'hith"esh' //using single coats ''
let dec3 = `rahul`

//  console.log(dec3)
// to concatinate

const name = "hitesh"
const repoCount = 50
// console.log(name + repoCount) //=> hitesh50value //not a good way
// console.log(name , repoCount) //not a good way

// Use String interpulation (best way)
//syntax ${} using backticks ``
// console.log(`Hello my name is ${name.toUpperCase()} and my repocount is ${repoCount}`)// => this way we can also call the string methods ex-> ${name.ToUpperCase}

//**** String declaration - 4 (object writing) */

let gameName = new String('hitesh')  //String Object declaration

let str = gameName.toUpperCase();
//console.log(str); //=> "HITESH"

//console.log(gameName); // => [String: 'hitesh']  =>it does not cahnge the oringinal string because strings are immutable in js that means once declared can not be modified

//** some methods of Strings */

//console.log(gameName.charAt(2)) // =>t // insert index poistion
//console.log(gameName.indexOf('t')) // => 2
//console.log(gameName.length) // => 6

// syntax => substring(indexStart) ,substring(indexStart,indexEnd)

// console.log(gameName.substring(2))  //=> tesh
// console.log(gameName.substring(2,5)) // tes (excludes indexEnd)

// for optional
//  console.log(gameName.substring()) =>hitesh

/************ slice() */
//syntax => slice(indexStart) ,slice(indexStart,indexEnd)

// console.log(gameName.slice(2))  => tesh
// console.log(gameName.slice(2,5)) => tes (excludes indexEnd)

//allowes negative also

// console.log(gameName.slice(-5)) => itesh assuming left -> right -ve indexing
// console.log(gameName.slice(-4,-1)) => tes

//for optional

// console.log(gameName.slice()) =>hitesh

/*****************************  trim()************** */
//to remove additional spaces ,works only whitsspace and line terminators

let newStr = "    hitesh     " //extra space note need 
// console.log(newStr) =>    hitesh
// console.log(newStr.trim()) =>hitesh (space removed)

/*****************************  replace()************** */
//to replace in the place of extra characters 

const url = "hitesh%20@ybl" //%20 extra character added

// console.log(url.replace('%20','-')) => hitesh-@ybl

/*****************************  includes()************** */
//to know exist or not

// console.log(url.includes('%20')) // => true


/************************* split()******************* */
// takes a pattern and divides this string into an unordered list of substrings by searching for the pattern,puts these substrings into an array and returns the array
//syntax split(separat)
//syntax  split(separator,limit)

let strp = "hitesh/choudhary/is/good/taecher for js"
 let get = strp.split('/')
// console.log(get)       =>[ 'hitesh', 'choudhary', 'is', 'good', 'taecher for js' ]

 get = strp.split('/',2)
//  console.log(get)       => [ 'hitesh', 'choudhary' ] //excludes end index

                