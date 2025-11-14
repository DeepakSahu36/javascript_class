//for each
 
const coding = ["js","ruby","c","cpp"]

//using function expression
// coding.forEach( function (item){
//   console.log(item)  // js ruby c cpp
// } ) //prely injected loop method for  iteration in array


//using arrow function
// coding.forEach((item)=>{
//   console.log(item)  // js ruby c cpp
// })


//passing function to forEach

// function printMe(item)
// {
//   console.log(item)
// }

//coding.forEach(printMe) //have to pass the function reference

// call back function accept upto 3 argument

// coding.forEach( (item,nim,ark) =>{

//   console.log(item, nim, ark) /* => js 0 [ 'js', 'ruby', 'c', 'cpp' ]
//   ruby 1 [ 'js', 'ruby', 'c', 'cpp' ]
//   c 2 [ 'js', 'ruby', 'c', 'cpp' ]
//   cpp 3 [ 'js', 'ruby', 'c', 'cpp' ]
//   */
// })


//using forEach with array of object [{},{},{}]

const myCode = [
  {
    languageName : "javascript",
    languageFile: "js"
  },
  {
    languageName : "java",
    languageFile: "java"
  },
  {
    languageName : "python",
    languageFile: "py"
  }
]

myCode.forEach( (item) =>{
  console.log(item.languageName); //=> javascript
  java
  python
})
