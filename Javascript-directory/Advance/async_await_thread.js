

// async function fun1(){
//  return  "Hello"
// }

// let x = fun1()
// console.log(x)

// function fun2(){
//   // return Promise.resolve("hello jee")
//   return new Promise(function(resolve, reject){
//     resolve("hello 2")
//   })
// }

// let y = fun2()
// console.log(y)

// fun2().then(function(data){
//   console.log(data)
// })

// let promiseOne = new Promise(function fun1(resolve,reject){
//   resolve("jskadfhksjh")
// })


// async function asyncfun(){
//       let result = await promiseOne
//       console.log(result)
// }

// asyncfun()

/*

->  async fault case does wait
-> await only waits for promise

function pro(){
  return setTimeout(function(){
  console.log("hellooo")
  },2000)
}

async function fun1(){
     console.log("start")
     let x = await pro()
     console.log("end")
}

fun1()


*/



function searchFood(item) {

  return new Promise(function fun1(resolve, reject) {
    console.log("Searching starts for ", item, ".....")
    setTimeout(function timer1() {
      let data = `list of ${item}`
      console.log(data)
      resolve({ item, data })
    }, 2000)
  })
}


function orderFood(item) {
  return new Promise(function pfun2(resolve, reject) {
    console.log("Select ", item)
    setTimeout(function timer2() {
      let id = Math.floor(Math.random() * 9999999)
      console.log(`order id created for ${item}`, id)
      resolve({item, id})
    }, 3000)
  })

}

function payment(item, id) {
  return new Promise(function pfun3(resolve, reject) {
    console.log(`Payment started for ${item} with orderId`, id)
    setTimeout(function timer3() {
      let status = true
   //console.log(`Payment successful with status`, status)
      resolve(status)
    }, 6000)
  })
}


// let result = searchFood('pizza').then(function consume1(dataarr) {
 
//     console.log(dataarr.data)
//   return orderFood(dataarr.item)

// }).then(function consume2(orderInfo){
//   console.log("Order id created successfully : ",orderInfo.id)
//   return payment(orderInfo.item,orderInfo.id)

// }).then(function consume3(status){
//    console.log("Payment successfull with status ", status)
// })

//************************ solving through async and await **************************** */

async function foodOrder(item){
  let result = await searchFood(item)

  /*
  let result = searchFood(item).then(function(foo){
  return foo
  })
  
  */
  let result2 = await orderFood(result.item)
  let result3 = await payment(result2.item,result2.id)
   //console.log(`Payment successful with status`, result3)
   return result3
}


foodOrder("kadai paneer").then(function success(result){
   console.log(`Payment successful with status`, result3)
})





