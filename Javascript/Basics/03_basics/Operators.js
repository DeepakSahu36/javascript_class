//********************* Arithmetic Operator ********************* */
//console.log(3+4) => 7
//console.log(3-4) => -1
//console.log(3*4) => 12
//console.log(3/4) => 0.75 (bcz we treat integer and float as Number)
//console.log(10%4) => 2 (remainder)
// console.log(-7/-5) //=> 1.4
// console.log(-7/5) //=> -1.4
// console.log(7/-5) //=> -1.4

//console.log(-7%5) => -2 (calculate remainder and then add sign of divident in result )
//console.log(7%-5) //=> 2
 //console.log(-7 % -5) => -2


 /*
   console.log(3.5 % 2) //=> 1.5 ( 2 goes into 3.1 full time ( bcz 2 * 1 = 2))
   console.log(-3.5 % 2) // - 1.5
  substract whta we have accounted for : 3.5 - ( 2 * 1) = 3.5 - 2 = 1.5

  */

  //console.log(2**3) => 8
 // console.log(2 ** -2) => 0.25 (x powe -n = 1/x to power n)
 //console.log((-2) ** 2) => 4( -2 * -2)
 //console.log((-1) ** 100) => 1 (even exponent makes it positive)
 //console.log((-5) ** 4) //=> -125

/* let a = 5
let x
 x= a++ //(post increment)//first use the value then increment
 console.log("a :",a,"x:", x) //a : 6 x: 5
 */

 /* let a1 = 5
let b 
 b= ++a1//(post increment) //first increment the valuye then use
 console.log("a1 :",a1,"b:", b) //a1 : 6 b: 6

 */

 /****************************** Assignment Operator **************************** */
 // x = 4 // = used to the value present in RHS into LHS
 // 4 = b //invalid ->LHS must be a variable

 /*let a = 5
 let x = a + 4 //RHS is an expression so first it will be evaluated then assign into x
 */

 /* let a = 5
 let x  //undefined -> is a special value
 x+=2  // undefined + 2
 console.log(x) => NaN 
 */

 /*
let y = null;
    y += 3
   console.log(y) // 3

*/
 
 /* let x = 3
 x+= 5 // works like x = x + 5
 //console.log(x) => 8
 */

// let x = 9
  //x -= 4 =>5
  //Simillarly +=,-=,*=,/=,**=,%= ( ++= -> invalid)

 /********************** Comparison Operator ***************************** */
  //results in boolean -> true/false
// === (strictly equal check)-> data with its type

// console.log("4" === 4) //false
// console.log(0 === false) // false
// console.log(null == undefined) //true
//console.log(null == NaN) //false

/********************** Logical Opeartor *************** */
// !true -> false
// !false -> true
//all the non-zero value treated as true except 0
//all non-empty string treated as true except empty string

// let a = 5
// let b  = !a
// console.log(b) //=> false

// let x = "hitesh"
// let y = !x
// console.log(y) => false

// let a = undefined
// let b = !a
// console.log(b) //=> true


 /*
let a = null
 let b = !a
 console.log(b) //=> true

 */



// && ( And opeartion checks condition all are should be true -> true if anyother is false then result is false)

//console.log( 4>3 && 5>8) => false

// let a = 5
// let b = 6
// let c = a>0 && ++b 
//console.log(c) => 7//********************it returns the value on which result is depend(super imp)

// console.log( 0 && 5) // => 0
// console.log( 2 && 5) // => 5
//console.log('' && 42) //''

// || ( OR if any of One is true then result is true otherwise false)

// console.log( null || 5) //=>5
// console.log(null || undefined) //=>undefined

//console.log(false || "hello" ) //=> hello

//console.log(true && false || true) //=> true
//console.log( 5 && null || true) => true
//console.log( 1 && null ) // => null

// let b = 10
// b =!!b
// console.log(b) //true (it just like conversion convertion a non boolean type value in boolean)

/*********************** Bitwise Operator **************************** */
//bitwise opeartor works 32 bit representation
// ~0 -> 1, ~1 -> 0

// let a = 12 & 10
// console.log(a)
/* Work flow...............&(and)
12 = 00000000 00000000 00000000 00001100
10 = 00000000 00000000 00000000 00001010
-------------------------------------------------
 8 = 00000000 00000000 00000000 00001000

 //Worl flow..................... |(or)

 12 = 00000000 00000000 00000000 00001100
 10 = 00000000 00000000 00000000 00001010
-------------------------------------------------
 14 = 00000000 00000000 00000000 00001110

  //Worl flow..................... ^(xor)

 12 = 00000000 00000000 00000000 00001100
 10 = 00000000 00000000 00000000 00001010
-------------------------------------------------
  6 = 00000000 00000000 00000000 00000110

  // Work flow................ ~(Not)
   5 = 00000000 00000000 0000000 00000101
  ~5 = 11111111 11111111 1111111 11111010
  //if first bit is one it treated as negative

  we have to take 2's compliment
1's =  00000000 00000000 00000000 00000101
                                        +1 (2's compliment)
    ---------------------------------------
 -6  = 00000000 00000000 00000000 00000110
// trick ~5 = - (5+1) => -6
//     ~(-5) = - (-5+1) => 4

 // Work flow................ <<(left-shift)
console.log(10 << 2) => 40 (actually it multiplies by 2)

 10 = 00000000 00000000 00000000 00001010  //reomve to bit from left 
    
      00000000 00000000 00000000 001010  //right side vacant place will be filled by 0
     
      ------------------------------------
 40 =  00000000 00000000 00000000 00101000


 // Work flow................ <<(right-shift)
console.log(10 >> 2) => 2 (actually it divides by 2)

  10 = 00000000 00000000 00000000 00001010 //remove 2 bit from right
         000000 00000000 00000000 00000010 // left side vacant place will be filled by 0
  --------------------------------------------
  2 =  00000000 00000000 00000000 00000010

  // console.log(-4 >> 1) => -2 it does not change the sign
   //console.log(-4 >> 5)  => -1
  

   console.log(-4 >>> 1) //sign bit also participate with >>> (unsigned right shift)
 */

//decimal to binary conversion
// let k = 25
//console.log(k.toString(2)) //=> 11001 //first it convert into binary then convert the binary as a string
// console.log(k.toString(8)) // 31 in octal
// console.log(k.toString(16)) //19 in hexadecimal

let x = 3.5

let z = Math.floor(x) 
//console.log(z) => 3
x = -3.5
z = Math.floor(x) 
//console.log(z)// => -4 //expecting -3 but get -4 bcz -4 is less that -3

//better to use truncate method

x = -3.5
z = Math.trunc(x) 
//console.log(z) // => -3

x = 3.5
z = Math.trunc(x) 
//console.log(z) // => 3

/*
// now lets do the same thing using bitwise operator
let y = ~~x // do not use with bigint
//console.log(y) // -3 

x = null
y = ~~x
//console.log(y) //=> 0

x = undefined
y = ~~x
//console.log(y) // 0

x = NaN
y = ~~x
console.log(y) // 0


*/

/* typeof operator */
//-> used to check that data type

let o = [10,20,0]
//console.log(typeof(o)) // object
//console.log(o instanceof Array) //=>true
//console.log( o instanceof Object) // true
//console.log(Array.isArray(o)) // true

let obj = {
  name : "hitesh",
  age : 23
}
//console.log('city' in obj) -> in  is a operator here
//console.log(obj.hasOwnProperty('name')) // true -> it is a method here


let obj1 = {
  name : "hitesh",
  age : 23
}

//console.log(obj1) //=>{ name: 'hitesh', age: 23 }
delete obj1.age //delet is a operator here
//console.log(obj1) // => { name: 'hitesh' }

let arr = [10,20,30,40]
//console.log(arr) //[ 10, 20, 30, 40 ]
delete arr[2]
//console.log(arr)//[ 10, 20, <1 empty item>, 40 ]

//to add empty element manually
let arr2 = [10,20,,50]
// console.log(arr2) //[ 10, 20, <1 empty item>, 50 ]

//ternary opearator(condition short hand)

// let h = -5
// let b = a > 0 ? "positive": "Negative"
// cole.log(b) //positive

//comma operator used to separate(,)
// let m= (10,20,30)
// console.log(m)//=>30 //last will will be inserted into variable

//*************spread operator (...)iterable
// let ar = [1,2,3,4]
//let br = ar // it assigns the reference of Array thatb has beeen stored in ar
//to copy the same the whole array

// let br = [...ar]
//console.log(br) //[ 1, 2, 3, 4 ]
//we can also add some extra value

// br = [...ar,78,9]
// console.log(br) //[ 1, 2, 3, 4, 78, 9 ]
// //ad before
// let cr = [3,7,...ar]
// console.log(cr) //[ 3, 7, 1, 2, 3, 4 ]

//using with function

// function f1(x,y,z){ //function should have equal number of parameter
//   return (x+y+z)
// }
// let arf = [10,20,30]
// console.log(f1(arf[0],arf[1],arf[2])) //=>60
// //using spread opearotor
// console.log(f1(...arf))//=>60

//*****************Nullsih operator ************
let v = 23
let v2 = null
let c

// if ( v === null || v === undefined )
//   {
//      c = v2
//   }
//   else{
//     c = v
//   }
//   console.log(c)
/* we can perform the same task using nullish operator */

c = v ?? v2
//console.log(c) //=>23 

// we can alos handle multiple valuees
c = null ?? 78 ?? "last"
//console.log(c) // 78

//we can't use || opearator fro the above problem because it will only work for null and 

// ********** Optioanal Chainning  operator  
let p1 = {
  name :"hitesh",
  age : 23,
  address : {
    //city : "surat",
    pin : 394221,
  },
  greet ()
  {
    console.log("modern js function declaration")
  }
}

//console.log(p1.address) => { city: 'surat', pin: 394221 }
//console.log(p1.address.pin) // => 394221

/* suppose if address is not present in p1 then it will show error to handle this and give 
a smooth experiance usin optional chainning operator

*/

//console.log(p1.address.city)//error
//console.log(p1.address?.city) //=>undefined (its not showing error)

//console.log(p1.say?.()) //=> undefined//for function call


//for array
let arr4 = null
//console.log(arr4[3]) //=>error //we are expecting an array value but
 //if it is nopt array then it will show error
 // console.log(a?.[3]) //=>undefined


