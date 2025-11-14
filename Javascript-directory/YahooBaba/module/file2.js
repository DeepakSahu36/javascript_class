//Result -1
/*

import {name} from "./file1.js"
import { sayHii } from "./file1.js"
import { User } from "./file1.js"
console.log(name)
sayHii()

let u1 = new User()

*/

// Result -2

/*

import {name,callMe,User} from "./file1.js"

console.log(name)

callMe()

let u1 = new User()

*/

//result -3 (Aliasing)

/*

// import with aliasing
import {name as naam,shortname} from "./file1.js"
console.log(naam)
shortname()

*/

//result -4(defauklt fun,var,class importing)

/*
import defaultFun from "./file1.js";
defaultFun()

*/

//Result -5(importing mixed )

/*

import fname,{age} from "./file1.js"

console.log(fname,age)

*/

//result -6(omport all)

/*

import * as all from "./file1.js"

console.log(all.name)
all.biki()

*/

//Result -7 (import deafault)

/*

import utils from "./file1.js"
utils.greet()

*/


// aggregate module


function user(name){
  console.log("Hello",name)
}

export {user};



