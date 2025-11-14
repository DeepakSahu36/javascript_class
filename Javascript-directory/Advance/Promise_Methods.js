

// function searchFood(item) {

//   return new Promise(function fun1(resolve, reject) {
//     console.log("Searching starts for ", item, ".....")
//     setTimeout(function timer1() {
//       let data = `list of ${item}`
//       console.log(data)
//       resolve({ item, data })
//     }, 2000)
//   })
// }


// function orderFood(item) {
//   return new Promise(function pfun2(resolve, reject) {
//     console.log("Select ", item)
//     setTimeout(function timer2() {
//       let id = Math.floor(Math.random() * 9999999)
//       console.log(`order id created for ${item}`, id)
//       resolve({item, id})
//     }, 3000)
//   })

// }

// function payment(item, id) {
//   return new Promise(function pfun3(resolve, reject) {
//     console.log(`Payment started for ${item} with orderId`, id)
//     setTimeout(function timer3() {
//       let status = true
//    //console.log(`Payment successful with status`, status)
//       resolve(status)
//     }, 6000)
//   })
// }




// async function foodOrder(item){
//   let result = await searchFood(item)
//   /*
//   let result = searchFood(item).then(function(foo){
//   return foo
//   })
  
//   */
//   let result2 = await orderFood(result.item)
//   let result3 = await payment(result2.item,result2.id)
//    //console.log(`Payment successful with status`, result3)
//    return result3
// }


// foodOrder("kadai paneer").then(function success(result){
//    console.log(`Payment successful with status`, result3)
// })




function fun1(){
  return new Promise(function pfun1(resolve, reject){
       setTimeout(function timer1(){
         resolve('promise one completed')
        //  reject('promise one rejected')
       },3000)
  })
}

function fun2(){
  return new Promise(function pfun2(resolve, reject){
       setTimeout(function timer2(){
        //resolve('promise two completed')
         reject('promise two rejected')
       },5000)
  })
}

function fun3(){
  return new Promise(function pfun3(resolve, reject){
       setTimeout(function timer3(){
              resolve('promise three completed')
           //reject('promise three rejected')
       },7000)
  })
}

// fun1().then(function(result1){
//    console.log(result1)
// })

// fun2().then(function(result2){
//    console.log(result2)
// })


// fun3().then(function(result3){
//    console.log(result3)
// })


// Promise.all() -> takes list of promises (iterable) and returns a single promise if all given promises are fulfilled.. all promises executes parallely


let x = Promise.all([fun1(),fun2(),fun3()]).then(function(data){
  console.log(data)

  /*
  [
  'promise one completed',
  'promise two completed',
  'promise three completed'
]

  */

}).catch((err)=>{
  console.log(err)
})
 



// let x = Promise.allSettled([fun1(),fun2(),fun3()]).then(function(data){
//   console.log(data)


// }).catch((err)=>{
//   console.log(err)
// })

/*
output :-
[
  { status: 'fulfilled', value: 'promise one completed' },
  { status: 'fulfilled', value: 'promise two completed' },
  { status: 'rejected', reason: 'promise three rejected' }
]

*/



// let x = Promise.race([fun1(),fun2(),fun3()]).then(function(data){
//   console.log(data)


// }).catch((err)=>{
//   console.log(err)
// })

/*promise one completed

*/


// let x = Promise.any([fun1(),fun2(),fun3()]).then(function(data){
//   console.log(data)


// }).catch((err)=>{
//   console.log(err)
// })


/*
  
returns the promise which is first exceuted and resolved ignorees rejected promise but`

if all rejected then -> [AggregateError: All promises were rejected] {
  [errors]: [
    'promise one rejected',
    'promise two rejected',
    'promise three rejected'
  ]
}



*/

 






