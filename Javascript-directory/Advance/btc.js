// function searchFood(item, cb) {
//   console.log("Searching for ", item, "........");
//   setTimeout(function () {
//     let list = `list of ${item}`;
//     cb(list,item);
//   }, 2000);
// }

// function orderFood(item,cb2){
// console.log("creating order id for ",item)
//   setTimeout(function(){
//     let id = Math.floor(Math.random() * 99999999)
//    // console.log(id)
//    cb2(id)
//   },4000)

// }

//  function payment(item,orderId,cb3){
//   console.log("Payment process initiated for ",item,"with orderId",orderId,".....")
//    setTimeout(function(){
//      let status = true
//      cb3(status)
//    },6000)

//   }

// let data = searchFood("kaju", function fun1(result,item){
//   console.log(result)
//   console.log("Selected : ", item)
//   orderFood(item, function fun2(orderId){
//    console.log('Order is created successfully for',item,'->',orderId);
//    payment(item,orderId,function fun3(status){
//     console.log("Payment successfull with status",status)
//    })
//   })
// });

// const promise = new Promise(function (resolve, reject) {
//   if (true) {
//     resolve("hii");
//   } else {
//     reject("error");
//   }
// }).then(function f1(response) {
//     console.log(response);
//   })
//   .catch(function f2(error) {
//     console.log("ERROR: ", error);
//   }).finally(function(){
//     console.log("bjhai jo hona thaa ho gaya");
//   });

// promise
//   .then(function f1(response) {
//     console.log(response);
//   })
//   .catch(function f2(error) {
//     console.log("ERROR: ", error);
//   }).finally(function(){
//     console.log("bjhai jo hona thaa ho gaya");
//   });

//console.log(promise);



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



// searchFood("kaju").then(function fun1(result){
//    console.log(result.list)
//     console.log("Select :" , result.item)
//     orderFood(result.item).then(function fun2(details){
//       console.log("orderId created for",details.item,"->",details.id)
//       payment(details).then(function fun3(status){
//       console.log("Payment succesfull with status ", status)
//       }).catch(function(error){
//   console.log("ERROR :",error)
// })
//     }).catch(function(error){
//   console.log("ERROR :",error)
// })
// }).catch(function(error){
//   console.log("ERROR :",error)
// })

// searchFood("kaju").then(function(result){
//    console.log(result.list)
//     console.log("Select :" , result.item)
//     return orderFood(result.item)
// }).then(function(details){
//    console.log("orderId created for",details.item,"->",details.id)
//    return payment(details)
// }).then(function(status){
//    console.log("Payment succesfull with status ", status)
// }).catch(function(error){
//   console.log("ERROR: ",error)
// })

/*  one way 

async function promiseHandle(item) {
try {
  
    let res1 = await searchFood(item);
    console.log(res1.list);
    console.log("Select :", res1.item);
    let res2 = await orderFood(res1.item);
    console.log("orderId created for", res2.item, "->", res2.id);
    let res3 = await payment(res2);
    console.log("Payment succesfull with status ", res3);
  
} catch (error) {
   console.log("ERROR: ",error)
} 

}

promiseHandle("pizza")

*/

// second way


// async function promiseHandle(item) {
  
//     let res1 = await searchFood(item);
//     console.log(res1.list);
//     console.log("Select :", res1.item);
//     let res2 = await orderFood(res1.item);
//     console.log("orderId created for", res2.item, "->", res2.id);
//     let res3 = await payment(res2)

//   return res3
// }

// promiseHandle("pizza").then(function (success) {
//   console.log("Payment succesfull with status ", success);
// }).catch(function(error){
//   console.log("ERROR:" ,error);
// })




// function searchFood(item) {
//   console.log("Searching for", item, "........");

//   return new Promise(function (resolve, reject) {
//     setTimeout(function () {
//       let list = `list of ${item}`;
//       if (list) {
//         console.log(list);
//         console.log("Select :", item);
//         resolve({ list, item });
//       } else {
//         reject("data fatching failed!");
//       }
//     }, 2000);
//   });
// }

// function orderFood(item) {
//   console.log("Order initiated for", item);
//   return new Promise(function (resolve, reject) {
//     setTimeout(function () {
//       let id = Math.floor(Math.random() * 99999999);
//       if(id) {
//         console.log("orderId created for",item, "->", id);
//         resolve({ id, item });
         
//       } else {
//         reject("order initiating failed!");
//       }
//     }, 4000);
//   });
// }

// function payment(data) {
//   console.log(
//     "Payment is under process for",
//     data.item,
//     "with id",
//     data.id,
//     "....."
//   );
//   return new Promise(function (resolve, reject) {
//     setTimeout(function () {
//       let status = true;
//       if (status) {
//          console.log("Payment succesfull with status ", status);
//         resolve(status);
//       } else {
//         reject("payment failed!");
//       }
//     }, 6000);
//   });
// }



// async function promiseHandle(item) {
// try {
  
//     let res1 = await searchFood(item);
//     let res2 = await orderFood(res1.item);
//     let res3 = await payment(res2);
  
// } catch (error) {
//    console.log("ERROR: ",error)
// } 

// }

// promiseHandle("pizza")

async function promiseHandle(items) {
  try {
    const searchResults = await Promise.all(items.map(product => searchFood(product)));
    console.log("Search Results:", searchResults);

    const orders = await Promise.all(searchResults.map(res => orderFood(res.item)));
    console.log("Orders:", orders);

    const payments = await Promise.all(orders.map(payment));
    console.log("Payments:", payments);
  } catch (error) {
    console.log("ERROR:", error);
  }
}

promiseHandle(["pizza", "burger", "pasta"]);




