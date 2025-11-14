//lets create promises then we will consume it
//as we know promise is an object so we have to create its instance

// Promise One

const promiseOne = new Promise(function (resolve, reject) {
  //do an sync task
  //DB calls, cryptography, network 

  setTimeout(function () {
    console.log('Async task is complete')

    resolve(); // to connect with then

  }, 1000)

})

//consumming promise

promiseOne.then(function () {  //.then is directly relatedto resolve // its receivs an argument automatically form promise block
  console.log('Promise Consumed')
})

// Promise Two

new Promise(function (resolve, reject) {
  setTimeout(function () {
    console.log('Async task 2 is complete')

    resolve(); // to connect with then

  }, 1000)
}).then(function () {
  console.log('Async 2 resolved')
})

// Promise Three 

const promiseThree = new Promise(function (resolve, reject) {
  setTimeout(function () {
    resolve({ username: 'hitesh', email: "chai@example.com" })
  }, 1000)
})

promiseThree.then(function (user) {
  console.log(user)
})

//Promise Four

const promiseFour = new Promise(function (resolve, reject) {
  setTimeout(function () {
    let error = false // true
    if (!error) {
      resolve({ username: 'hitesh', password: '123' })
    } else {
      reject('ERROR: something went wrong')
    }
  }, 1000)
})

// promiseFour.then().catch

/* wrong way

const username = promiseFour.then( (user)=>{

 //to extract only username from whole data
   return user.username })

 console.log(username)

 */
//chainnig/ thening 😉
promiseFour.then(function (user) {
  return user.username
}).then(function (username) {
  console.log(username)
}).catch(function (error) {
  console.log(error)
}).finally(function () {
  console.log('the promise is either resolved or rejected')
})

// Promise five

const promiseFive = new Promise(function (resolve, reject) {

  setTimeout(function () {

    let error = true

    if (!error) {
      resolve({ username: 'javascript', password: '1234' })
    }
    else {
      reject('ERROR: js went wrong')
    }

  }, 1000)

})

//solve/consuming with different approach
//async and wait jusr like then and catch but it waits for the result if the result fails then it stops suddenly
//async and await can't handle error directly -> try catch

async function consumePromiseFive() {

  try {
    const response = await promiseFive //promise is an object
    console.log(response)
  }
  catch (error) {
    console.log(error)
  }

}

consumePromiseFive()

//some extra

async function getAllUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users') //it returns a promis
  const data = await response.json()
  console.log(data)
  } catch (error) {
    console.log("E: ", error)
  }
}

getAllUsers()

//writting with .then and .catch

// the global fetch() method starts the process ofr fetching a resourcefrom the network, returning a promise  whichn is fulfilled once the response  is available

fetch('https://jsonplaceholder.typicode.com/users').then( function(response){

  return response.json()

}).then(function(data){
  console.log(data)
})
.catch( function (error){
  console.log(error)
})

// 