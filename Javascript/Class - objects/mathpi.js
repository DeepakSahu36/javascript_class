
const descriptor = Object.getOwnPropertyDescriptor(Math,'PI')
//console.log(descriptor)

// console.log(Math.PI)
// Math.PI = 4
// console.log(Math.PI)


//lets do it for own

const chai = {
  name : 'ginger chai',
  price : 250,
  isAvailable : true,
  orderchai : function(){
    console.log('chai nai bani')
  }

}

//console.log(Object.getOwnPropertyDescriptor(chai, 'name'))

// //to set property or define

 Object.defineProperty(chai,'name',{
//  writable : false,
  enumerable: false,
 })

//  console.log(Object.getOwnPropertyDescriptor(chai, 'name'))

for ( let [key, value] of Object.entries(chai)){

  if ( typeof value !== 'function' ){
  console.log(`${key} : ${value}`)
  }

}