const accountId = 123
let accountEmail = 'hitsh@google.com'
var accountPasword = '12234'
accountCity = 'Surat'
let accountState;

//accountId = 234 // not allowed
accountEmail = 'hc@io.com'
accountPasword ='gb556'
accountCity = 'bengaluru'

 console.log(accountId);

 /*
 please please to dont use var because of issue in block scope and function scope
 */

console.table([accountId,accountEmail,accountPasword,accountCity,accountState])

/*

Extra knowledge

"use strict"; //treat all js code as a newer version

alert('hello') //allowed in browser not nodejs

console.log('heii'); console.log('hello) // rust code readability better to write in new line

*/
