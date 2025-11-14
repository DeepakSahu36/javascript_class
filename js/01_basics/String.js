// String

//  Constructive way of string declaration

const name = `hitesh` // "hitesh" // `hitesh` -> string interpulation
//console.log(name) // hitesh

const repoCount = 50

//console.log(name + repoCount)//here we are perfroming string concatination but its not a good way

//using string interpulation //actually we make placeholder and to inject variable

//console.log(`Hello my name is ${name} and my repo count is : ${repoCount}`)

// string object declaration

const mystr = new String ('hitesh')

// console.log(mystr) //[String: 'hitesh']
// console.log( typeof mystr) //object

/******** String Methods **************** */

// console.log(mystr['0']) //h
// console.log(mystr[0]) //h
// console.log(mystr.length) //6
// console.log(mystr.toUpperCase()) // HITESH
// console.log(mystr.charAt(2)) //t
//console.log(mystr.at(-3)) //e => right to left negative indexing


/**** searching in string ********* */
// console.log(mystr.indexOf('i')) // 1 => pehla match ka index
//console.log(mystr.lastIndexOf('h')) //5 => last match ka index
//console.log(mystr.includes('te')) => true //present hai yaa nahi (true.false)
//console.log(mystr.startsWith('hi')) //true
//console.log(mystr.endsWith('sh')) //true

/*********************** Searching Parts *************/
//slice() => allows negative index also

// console.log(mystr.slice(-5)) => itesh
// console.log(mystr.slice(-5, -3)) => it 
// console.log(mystr.slice(0,-2))  => hite

//console.log(mystr.substring(1,5)) //ites does not allows negative
//console.log(mystr.substring(2)) //tesh

const txt = 'I love javascript'
// console.log(txt.replace('love','like')) =>I like javascript //replace first match

const data = 'a+b+a+b'
//console.log(data.replaceAll('a','x')) //=>x+b+x+b //saare matches replace karta hai

const msg = "   Hello!   3 "

//console.log(msg.trim()) ; //"hello!" => start/end space remove karta hai works on whitespace and newline terminator

//console.log(msg.trimStart()) //Hello!   3 =>trims from start
//console.log(msg.trimEnd()) //  hello!   3 // trims from end

let num = '5'
//console.log(num.padStart(3,'0')) //005
//console.log(num.padEnd(4,'0')) //5000

let sentence = 'I am learning Js'
//split(separator) -> String ko array me convert karta hai besed on separator

// let arr = sentence.split()
// console.log(arr) //[ 'I am learning Js' ]

// let arr = [...sentence]
// console.log(arr)

//console.log(sentence.split(' ')) //[ 'I', 'am', 'learning', 'Js' ]

//joins(separator) agains convert into string its is array method

// console.log(arr.join(' '))     //I am learning Js

//console.log('hii'.repeat(3))  //hiihiihii => string ko  repeat karta hai





