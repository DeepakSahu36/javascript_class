// Constant
const accountId = 1234

// variable
let accountEmail = 'hitesh@gmail.com'
var accountPassword = '12@deb'
accountCity = 'jaipur'

//accountId = 234 //Error:Assignment to constant variable.

// console.log(accountId)

/*
 prefer not to use var
 because of issue in block scope and functional scope
*/

// var name = 'hitesh'
//  name = 'miteshj'
// {
//   var name = 'rajesh'
//  // console.log(name)
// }

let name = 'hitesh'

{

let name = 'mitesh'


}

//console.log(name)

let accountState ;

//console.log(name)

// accountEmail = 'hc@hc.com'
// accountPassword = 'bh$23'  
// accountCity = 'bengaluru'

// console.log(accountEmail)
// console.log(accountPassword)
// console.log(accountCity)

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
