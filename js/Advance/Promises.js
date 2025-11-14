// Promise - 1
// promise is an object it takes call back inside

// const promiseOne = new Promise( function (resolve, reject){
  // Do an sync task
  // DB calls, cryptography, network

//   setTimeout( function(){
//     console.log('Async task is completed')
//     resolve()
//   },1000)
// })

// // lets consume promise

// promiseOne.then(function(){
//   console.log('promise consumed')
// })

// promise - 2

// new Promise(function(resolve,reject){
//  setTimeout(function(){
//   console.log('Async task 2')
//   resolve()
//  },1000)
// }).then(function(){
//   console.log('Async 2 resolved')
// })

// // promise - 3
  
// const promiseThree = new Promise(function(resolve,reject){
//   setTimeout(function(){
//    resolve({username: 'chai', email : 'chai@chai.com'})
//   },1000)
// })

// promiseThree.then(function(user){
//   console.log(user)
// })

//promise - 4

// const promiseFour = new Promise(function(resolve,reject){
//   setTimeout(function(){

//     let error = true
//     if (!error ){
//        resolve({username:'hitesh',password: '123#'})
//     }else{
//       reject('ERROR: Something Went wrong')
//     }
  
//   },1000)
// })

// promiseFour
// .then(function(user){
//   console.log(user)
//   return user.username
// })
// .then((username)=>{
//   console.log(username)
// })
// .catch(function(error){
//   console.log(error)
// })
// .finally(()=>{
//   console.log('The Promise is either resolved or rejected');
// })


// promise -5 

// const promiseFive = new Promise(function(resolve,reject){
//   setTimeout(function(){

//     let error = true
//     if (!error ){
//        resolve({username:'hitesh',password: '123#'})
//     }else{
//       reject('ERROR: Js Went wrong')
//     }

//   },1000)
// });

// async  function consumePromiseFive(){
// try {
//    const response =  await promiseFive
//    console.log(response)
// } catch (error) {
//   console.log(error)
// }
// }

// consumePromiseFive();

//Extra
// async function getAllUsers(){
//   try {
//     const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = await response.json()
//     console.log(data)
//   } catch (error) {
//     console.log('E: ',error)
//   }
// }

// getAllUsers()

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
  return response.json()
}).then((data)=>{
  console.log(data)
})
.catch((error)=>{
  console.log(error)
})                         