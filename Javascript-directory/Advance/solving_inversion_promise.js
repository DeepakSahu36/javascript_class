
// solving inversion control through promise

function searchFood(item) {

  return new Promise(function fun1(resolve, reject) {
    console.log("Searching starts for ", item, ".....")
    setTimeout(function timer1() {
      let data = `list of ${item}`
      // resolve([item, data]) // only one value at a time
      resolve({ item, data })
    }, 2000)
  })
}


function orderFood(item) {
  return new Promise(function pfun2(resolve, reject) {
    console.log("Select ", item)
    setTimeout(function timer2() {
      let id = Math.floor(Math.random() * 9999999)
      resolve({item, id})
    }, 3000)
  })

}

function payment(item, id) {
  return new Promise(function pfun3(resolve, reject) {
    console.log(`Payment started for ${item} with orderId`, id)
    setTimeout(function timer3() {
      let status = true
      resolve(status)
    }, 6000)
  })
}

let result = searchFood('pizza').then(function consume1(dataarr) {
  // console.log(dataarr[0])
  // console.log(dataarr[1])

  // console.log(dataarr)

  // console.log(dataarr.item)
  // console.log(dataarr.data)


  // console.log(dataarr.data)
  // orderFood(dataarr.item).then(function consume2(orderId) {
  //   console.log("Orfer id created successfully: ", orderId)
  //   payment(dataarr.item, orderId).then(function (response) {
  //     console.log("Payment successfull with status ", response)
  //   })
  // })
    console.log(dataarr.data)
  return orderFood(dataarr.item)

}).then(function consume2(orderInfo){
  console.log("Order id created successfully : ",orderInfo.id)
  return payment(orderInfo.item,orderInfo.id)

}).then(function consume3(status){
   console.log("Payment successfull with status ", status)
})



