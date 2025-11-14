/*
  
  callback function problem
  -> callback hell
  -> Inversion of Control

  context -> search --> order --> id ---> payment

*/

// lets built a function that will search

function searchFood(item,cb1){
   console.log("searching for ",item ,"......");
   setTimeout(function timer1(){
       let data = `list of ${item}`
        cb1(item, data)
   }, 3000)
}

function orderFood(item,cb2){
    console.log("Select ", item)
    setTimeout(function timer2(){
    let id = Math.floor(Math.random() * 9999999)
    cb2(id)
    },4000)
}

function payment(item, id, cb3){
  console.log(`Payment started for ${item} with orderId`,id)
  setTimeout(() => {
      let status = true;
      cb3(status)
  },6000);
}


 let result = searchFood("burger",function fun1(item,data){
   console.log(data)
   orderFood(item, function fun2(orderId){
    console.log("Orfer id created successfully: ",orderId)
    payment(item, orderId, function fun3(response){
    console.log("Payment successfull with status ", response)
    }) 
   })
 })

 /*
 callback hell -> having multiple callback inside a callback function
 Inversion Control -> loosing control over our code

 solution  -> Promise
 */

 




