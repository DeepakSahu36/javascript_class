/* Promise Methods

.then() → handle success

.catch() → handle failure

.finally() → always runs

Promise.resolve() -> returns a Promise object that is resolved with the given value if the value is already a promise it returns directly

Promise.reject() -> returns a promise object that is rejected with the given reason

Promise.all() → wait for all success (fail fast)

Promise.allSettled() → wait for all done (both success + failure)

Promise.race() → first result wins (success or fail)

Promise.any() → first successful wins (ignore failures)


*/


// let promise1 = new Promise(function(res,rej){
//   setTimeout(function(){
//     if(!true){
//       res("i am promise one")
//     }else{
//      rej(" promise one rejected")
//     }
//   },2000)
// })

// let promise2 = new Promise(function(res,rej){
//   setTimeout(function(){
//     if(!true){
//       res("i am promise two")
//     }else{
//      rej(" promise two rejected")
//     }
//   },4000)
// })

// let promise3 = new Promise(function(res,rej){
//   setTimeout(function(){
//    if(!true){
//       res("i am promise three")
//     }else{
//      rej(" promise three rejected")
//     }
//   },6000)
// })

// promise1.then(function(result1){
//  console.log(result1)
// })

// promise2.then(function(result2){
//  console.log(result2)
// })

// promise3.then(function(result3){
//  console.log(result3)
// })

//  Promise.all([promise1,promise2,promise3]).then(function(allResult){
//   console.log(allResult)
//  }).catch(function(error){
//    console.log("ERROR: ",error)
//  })

//  Promise.allSettled([promise1,promise2,promise3]).then(function(allResult){
//   console.log(allResult)
//  }).catch(function(error){
//    console.log("ERROR: ",error)
//  })


//  Promise.race([promise1,promise2,promise3]).then(function(allResult){
//   console.log(allResult)
//  }).catch(function(error){
//    console.log("ERROR: ",error)
//  })


//  Promise.any([promise1,promise2,promise3]).then(function(allResult){
//   console.log(allResult)
//  }).catch(function(error){
//    console.log("ERROR: ",error)
//  })




function searchFood(item) {
  console.log("Searching for", item, "........");

  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      let list = `list of ${item}`;
      if (list) {
        resolve({ list, item });
      } else {
        reject("data fatching failed!");
      }
    }, 2000);
  });
}

function orderFood(item) {
  console.log("Order initiated for", item);
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      let id = Math.floor(Math.random() * 99999999);
      if (id) {
        resolve({ id, item });
      } else {
        reject("order initiating failed!");
      }
    }, 4000);
  });
}

function payment(data) {
  console.log(
    "Payment is under process for",
    data.item,
    "with id",
    data.id,
    "....."
  );
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      let status = true;
      if (status) {
        resolve(status);
      } else {
        reject("payment failed!");
      }
    }, 6000);
  });
}

async function promiseHandler(items){
  try {

    // let searchResult = await Promise.all(items.map(item => searchFood(item)))
        let searchResult = await Promise.all(items.map(searchFood))

    console.log(searchResult)
  
     let order = await Promise.all(searchResult.map(od => orderFood(od.item)))
    console.log("Order ids :", order)
   
    // let paymentpath = await Promise.all(order.map(pm => payment(pm)))
      let paymentpath = await Promise.all(order.map(payment))
    console.log("Payment status :",paymentpath)
    
  } catch (error) {
    console.log("ERROR : ",error)
  }
}

promiseHandler(["pizza","burger","pazta"])




