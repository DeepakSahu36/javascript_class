function searchFood(item) {
  return new Promise(function fun1(resolve, reject) {
    console.log("Searching starts for ", item, ".....");
    setTimeout(function timer1() {
      let data = null;
      // resolve([item, data]) // only one value at a time
      if (data) {
        resolve({ item, data });
      } else {
        reject("list is empty");
      }
    }, 2000);
  });
}

function orderFood(item) {
  return new Promise(function pfun2(resolve, reject) {
    console.log("Select ", item);
    setTimeout(function timer2() {
      let id = Math.floor(Math.random() * 9999999);
      if (id) {
        resolve({ item, id });
      } else {
        reject("Order id creation failed");
      }
    }, 3000);
  });
}

function payment(item, id) {
  return new Promise(function pfun3(resolve, reject) {
    console.log(`Payment started for ${item} with orderId`, id);
    setTimeout(function timer3() {
      let status = true;
      if (status) {
        resolve(status);
      } else {
        reject("payment failed");
      }
    }, 6000);
  });
}

let result = searchFood("pizza")
  .then(function consume1(dataarr) {
    console.log(dataarr.data);
    return orderFood(dataarr.item);
  })
  .then(function consume2(orderInfo) {
    console.log("Order id created successfully : ", orderInfo.id);
    return payment(orderInfo.item, orderInfo.id);
  })
  .then(
    function consume3(status) {
      console.log("Payment successfull with status ", status);
    }
    // function reject(err) {
    //   console.log("ERROR: ", err);
    // }
  )
  .catch(function (error) {
    console.log("ERROR: ", error);
  });
