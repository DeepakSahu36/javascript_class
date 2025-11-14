
const promiseOne = new Promise(function(resolve, reject){
  // Do an async task
  //DB calls
  //Cryptography
  //Network call
 setTimeout(function(){
  console.log('Async task is complete')
  resolve()
 },1000)

})

// promise consumption

promiseOne.then(function(){
  console.log('Promise Consumed')
})

new Promise(function(resolve, reject){
  setTimeout(function(){
    console.log('Async task 2')
    resolve()
  },1000)
}).then(function(){
  console.log('Async 2 resolved')
})


const promiseThree = new Promise(function(resolve, reject){
  setTimeout(function(){
   resolve({username:"Chai", email:"chai@example"})
  },1000)
})

promiseThree.then(function(user){
   console.log(user)
})


const promiseFour = new Promise(function(resolve, reject){
  setTimeout(function(){
    let error = false //true
    if (!error){
     resolve({username:"HITESH", passsword: "123"});
    }else{
      reject("ERROR: Something went wong");
    }
  
  },1000)
})

promiseFour.then((user) => {
  console.log(user)
   return user.username
}).then((name)=>{
  console.log(name)
}).catch((error)=>{
   console.log(error)
}).finally(()=>{
  console.log("The promise is either resolve or rejected")
})

const promiseFive = new Promise(function(resolve, reject){
  setTimeout(function(){
    let error = true
    if(!error){
   resolve({username :"chaiaur code",passsword : "2324",email : "chai@ex.com"})
    }else{
      reject("ERROR: chai is not prepared yet")
    }
  },1000)
})

async function consumePromiseFive(){
try{
  const response =  await promiseFive
console.log(response)
}catch(error){
   console.log(error)
}
}


consumePromiseFive()


// capturing api response

// async function getAllUser(){
  
//  try{
//     const response = await fetch('url')
//     const data = await response.json()
//     console.log(data)
//  }catch(error){
//   console.log("E :",error)
//  }

// }

// getAllUser()


fetch("url").then((response)=>{
  return response.json()
}).then((data)=>{
  console.log(data)
}).catch((error)=>{
  console.log(error)
})