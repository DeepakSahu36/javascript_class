
// const promiseOne = new Promise(function(resolve, reject){
//       if(false){
//           resolve("hello")
//       }else{
//          reject("error hai bhai")
//       }

// })

//console.log(promiseOne)

//************ promise Consumption  - 1 ****************

// promiseOne.then(function fun1(data){
//   console.log("Data came :",data)
// }, function fun2(err){
//   console.log("ERROR: ",err)
// })


// ************promise Consumption  - 2 ************

// promiseOne.then(function fun1(data){
//   console.log(data)
// }).catch(function fun2(err){
//   console.log(err)
// }).finally(function fun3(){
//   console.log("dekho jo hona thaa ho gaya")
// })


// to pass argument to the promise we have to wrap it in a function

function prommiseWrapper(text) {
  // let promiseOne = new Promise(function (resolve, reject) {
  //   if (true) {
  //     resolve(text);
  //   } else {
  //     reject("error hai bhai")
  //   }

  // })

  // return promiseOne

  return new Promise(function (resolve, reject) {
    if (!true) {
      resolve(text);
    } else {
      reject("error hai bhai")
    }

  })

}

//  let promiseHolder = prommiseWrapper("hii")
//   promiseHolder.then(function(data){
//     console.log(data)
//   }).catch((err) => {
//  console.log(err)
//   })

// prommiseWrapper("hello jee ").then(function (data) {
//   console.log(data)
// }).catch((err) => {
//   console.log(err)
// })


function promiseWrap2(text){
  return new Promise(function(resolve, reject){
    resolve(text)
  }
)}

  const holder = promiseWrap2("Namaste").then(function(data){
  return data
}).then((result)=>{
  console.log(result)
})


// .then also returns a promise that we can again  consume using .then
