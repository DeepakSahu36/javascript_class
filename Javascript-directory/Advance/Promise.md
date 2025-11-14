# Promise theory with  practise
``` javascript
// function searchFood(item, cb1) {
//   console.log("searching for ", item, "........");
//   setTimeout(function timer1() {
//     let data = `list of ${item}`;
//     cb1(item, data);
//   }, 2000);
// }

// function orderFood(item, cb2) {
//   console.log(`select ${item}`);
//   console.log(`creating order id for`, item);
//   setTimeout(function timer2() {
//     let orderId = Math.floor(Math.random() * 99999999);
//     cb2(item, orderId);

//   }, 4000);
// }

// function payment(item, id, cb3){
//   console.log("payment process initiated for ", item, "with order id ", id)
//   setTimeout(function timer3(){
//     let status = true
//     cb3(status)
//   },6000)
// }

// let result = searchFood("pizza", function fun1(item, response) {
//   console.log(response)
//   orderFood(item, function fun2(item, id){
//    console.log(`Order it created for `, item,"-",id )
//    payment(item, id , function fun3(status){
//     console.log("payment successfull with status : ", status)
//    })
//   });

// });

// let promiseOne = new Promise(function cb1(resolve , reject){

//       resolve("hello jee")

// })

// promiseOne.then(function res(resolve){
//   console.log(resolve)}
// , function rej(reject){
//     console.log(reject)
// })

// promiseOne.then(function fun1(response){
//   console.log(response)
// }).catch(function fun2(error){
//    console.log("ERROR: ",error)
// }).finally(function fun3(){
//   console.log("dekho jo hona thaa ho gaya")
// })

// const result =  promiseOne.then(function fun1(response){
//      return response

// }).then(function h(data){
//  console.log(data)
// })

// result.then(function h(data){
//  console.log(data)
// })

// console.log("start")

// setTimeout(function greet(){
//   console.log("i am in set time out")
// },1000)

// function promiseWrapper(text){

// return new Promise(function cb1(resolve , reject){

//       resolve(text)

// })

// }

// // const promiseTwo = promiseWrapper("hey siri")
// //   promiseTwo.then(function (data){
// //    console.log(data)
// //   })
// promiseWrapper("hey siri").then(function (data){
//    console.log(data)
//   })

//   console.log("end")

//************** solving calllback by promise ****************** */

function searchFood(item) {
  console.log("searching for ", item, "............");
  return new Promise(function p1(resolve, reject) {
    setTimeout(function timer1() {
      let data = `list of ${item}`;
      resolve({ item, data });
    }, 2000);
  });
}

function orderFood(item) {
  console.log("Order id creating for ", item);
  return new Promise(function p2(resolve, reject) {
    setTimeout(function timer2() {
      let orderId = Math.floor(Math.random() * 99999999);
      resolve({ item, orderId });
      // resolve({item,orderId});// inversion control solved
    }, 4000);
  });
}

function payment(item, id) {
  console.log("payment process initiated for ", item, "with id ", id);
  return new Promise(function p3(resolve, reject) {
    setTimeout(function timer3() {
      let status = true;
      resolve(status);
    }, 6000);
  });
}

// searchFood("kajukatli").then(function fun1(result) {
//   console.log(result.data);
//   console.log("select ", result.item);
//   orderFood(result.item).then(function fun2(result2) {
//     console.log(
//       "Order is created successfully for ",
//       result2.item,
//       "-",
//       result2.orderId
//     );
//     payment(result2.item, result2.orderId).then(function fun3(result4) {
//       console.log("payment successful with status :", true);
//     });
//   });
// });

// searchFood("burger").then(function fun1(result){
//   console.log(result.data);
//  console.log("select ", result.item);
//  return orderFood(result.item)
// }).then(function fun2(result2) {
//     console.log("Order is created successfully for ", result2.item, "-", result2.orderId);
//     return payment(result2.item, result2.orderId)
// }).then(function fun3(result4) {
//        console.log("payment successful with status :", result4);
// })

//solving call back using async await

// function fun(){
//   return "hii"
// }
// console.log(fun())

async function afun(item) {
  let result = await searchFood(item);
  console.log(result.data);
  console.log("select ", result.item);
  let result2 = await orderFood(result.item);
  console.log("Order is created successfully for ", result2.item, "-", result2.orderId);
  let result3 = payment(result2.item, result2.orderId).then(function(status){
  // console.log("payment successful with status :", status);
  return status
  })
  //  console.log("payment successful with status :", result3);
  return result3
}

const all = afun("mazaa")
all.then((status)=>{
 console.log("payment successful with status :", status);
})

```