
// ************************** String literal (premitive string *******************
// -> it creates a primitive string value
// -> its more efficient in terms memory and performance
// -> when you use mathods on this string, javacsript automatically wraps it in a String Object temporarily ( a process called "autoboxing")

// String -> textual data
 let name = 'hitesh'
 let newname = "Rahul"
 let age = 23

//  console.log(name + age + "Hello")

//string interpulation
let string3 = `My name is ${name} and my age is is ${age}`
// console.log(string3)

//console.log( typeof string3) // string

//************** */ String constructor (String Object)  ***************************

//-> this creates a  String object (not a primitive string)
//->it's an object so type of would return "object" instead of "string"

let str = new String()

// console.log(str) // [String: '']
// console.log(typeof str) // obejct

// let str2 = new String()
// console.log(str2)  //[String: '']

 let str2 = new String("jash")
// console.log(str2)  //[String: 'jash']

//************* string property and methods *************** */
//=> strings are immutable in js
// console.log(str2[0]) -> j
// console.log(str2["0"]) -> j
// console.log(str2.length) //4
// console.log(str2.toUpperCase()) // JASH
///console.log(str2.charAt(2)) //s
//console.log(str2.indexOf('h')) //3
//console.log(str2.at(-4)) // negative indexing from right to left

 let gameName = new String('hitesh-hc')

// let newStr = gameName.substring(0,4)
//console.log(newStr)//hite -> excluedes last index

// let str3 = gameName.slice(0,4) 
// console.log(str3) //hite

// let str3 = gameName.slice(-9,-3)  // hitesh
//let str3 = gameName.slice(-9,2)  // hi

let str4 = "  hitesh  "
// console.log(str4)
// console.log(str4.trim()) => only works whitespace and line terminators
//str4.trimStart(), str4.trimEnd()

const url = "https://hitesh.com/hitesh%20choudh%20ary" // browser do not understands whitespace so its convert with %20
//to remove this
//console.log(url.replace('%20','-')) //https://hitesh.com/hitesh-choudh%20ary -> replaces first match
//console.log(url.replaceAll('%20','-')) //https://hitesh.com/hitesh-choudh-ary -> replaces all matches

//console.log(url.includes('sunday')) //false


 let gameName2 = new String('hitesh-hc-com')
 console.log(gameName2.split()) //[ 'hitesh-hc-com' ]
  // console.log(gameName2.split('-')) //[ 'hitesh', 'hc', 'com' ]
  //console.log(gameName2.split('-',2)) //[ 'hitesh', 'hc' ] -> we can also set the limit

  let strvalue = "hello munim"
  //console.log(strvalue.startsWith('he')) //true
    //console.log(strvalue.startsWith('i')) //false

    let addvalue = "6"
  //console.log(addvalue.padStart(3,'0')) //006
 // console.log(addvalue.padEnd(4,'0')) // 6000

 let msg = "hii"
 //console.log(msg.repeat(3))//hiihiihii



                          










 








