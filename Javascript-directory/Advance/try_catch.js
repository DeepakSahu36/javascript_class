// function searchFood(item) {
//   return new Promise(function fun1(resolve, reject) {
//     console.log("Searching starts for ", item, ".....");
//     setTimeout(function timer1() {
//       let data = `lis of ${item}`;
//       // resolve([item, data]) // only one value at a time
//       if (data) {
//         resolve({ item, data });
//       } else {
//         reject("list is empty");
//       }
//     }, 2000);
//   });
// }

// function orderFood(item) {
//   return new Promise(function pfun2(resolve, reject) {
//     console.log("Select ", item);
//     setTimeout(function timer2() {
//       let id = Math.floor(Math.random() * 9999999);
//       if (id) {
//         resolve({ item, id });
//       } else {
//         reject("Order id creation failed");
//       }
//     }, 3000);
//   });
// }

// function payment(item, id) {
//   return new Promise(function pfun3(resolve, reject) {
//     console.log(`Payment started for ${item} with orderId`, id);
//     setTimeout(function timer3() {
//       let status = true;
//       if (status) {
//         resolve(status);
//       } else {
//         reject("payment failed");
//       }
//     }, 6000);
//   });
// }

// async function foodOrder(item) {
//   try {
//     let result = await searchFood(item);
//      console.log(result.data)
//     let result2 = await orderFood(result.item);
//     console.log("Order id created for ",result2.item," with ", result2.id)
//     let result3 = await payment(result2.item, result2.id);
//     console.log(`Payment successful with status`, result3);
//     return result3;
//   } catch (error) {
//     console.log(error)
//   }
// }

// // foodOrder("kadai paneer").then(function success(result){
// //    console.log(`Payment successful with status`, result3)
// // })

// foodOrder("daaalChini");


try {
  console.log(num)
} catch (error) {
   console.log(error)
   //error.type
}


