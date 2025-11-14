// for of  -> value specific

// ['','','']
// [{},{},{}]

// const arr = [1,2,3,4,5]

// for ( const num of arr ){
//   console.log(num)
// }

// const greetings = 'Hello world'

// for (const  greet of greetings){
//   console.log(greet)
// }

// Map 
// const map = new Map()
// map.set('IN', 'India')
// map.set('USA', 'united states of america')
// map.set('Fr', 'France')

//console.log(map)

// for ( const [key,value] of map){
//   console.log(key, ':', value)
// }

// const obj = {
//   game : 'nfs',
//   game2 : 'spiderman'
// }

// for ( const [key,value] of obj){
//    console.log(key, ':', value) 
// } not working with object

/******--------------------------------------------------------------------------- */

// for in

// const mobj = {
//   js :' javascript',
//   cpp : 'c++',
//   rb : 'ruby',
// }

// for (const key in mobj){
//   console.log(mobj[key])
// }

// const prog = ['cpp','java','js','py']
// for(const key in prog){
//   console.log(key)
//   console.log(prog[key])
// }

const js = 'Namaste javascript'

// for ( const key in js){
//   console.log(key) //index 0 1 2....
// }

//for in will not work with Map -> not iterable

// forEach
const coding = ['js','eng', 'hin','cpp']

// coding.forEach(function(item){
// console.log(item)
// })

// coding.forEach((item)=>{
// console.log(item)
// })

// function printme(item){
//   console.log(item)
// }
// coding.forEach(printme)

// coding.forEach( (item,index)=>{
//   console.log(item ,':', index)
// })

const mycoding = [
  {
    langname :'java',
    filename :'java'
  },
  {
    langname :'javascript',
    filename :'js'
  },
  {
    langname :'python',
    filename :'py'
  }
]

mycoding.forEach((item)=>{
 // console.log(item)
 console.log(item.filename)
})