
// console.log(Math.PI)
// Math.PI = 5
// console.log(Math.PI)

// const descriptor = Object.getOwnPropertyDescriptor(Math,'PI')
// console.log(descriptor) // PI-> writable flase here

const chai = {
  name : 'gingerChai',
  price :250,
  isAvailable : true,
  orderChai : function(){
  console.log('chai nai bani');
  }
}

//console.log(chai)
//const mypropDescriptor = Object.getOwnPropertyDescriptor(chai,'name')
//console.log(mypropDescriptor)

// Object.defineProperty(chai,'name',{
//   value:'masalachai',
//   writable : false,
//   enumerable :false
// })

// console.log(chai.name)
// chai.name = 'helathychai'
// console.log(chai.name)

for(let [key, value] of Object.entries(chai)){
   
  if ( typeof value !== 'function'){
    console.log(`${key}: ${value}`);
  }
}
