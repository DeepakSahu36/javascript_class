
//**************** for - in with Object **************** */
const obj ={
  js : "Javascript",
  cpp : "C++",
  rb : "ruby",
  swift : "swift by apple"
}

//use for in loop to iterate over object .
//we also use for in for other cases

for ( const key in obj)
{
  /* console.log(key) // js cpp rb swift(only keys are comming)

  js
cpp
rb
swift
*/

 /* console.log(obj[key]) //we use [] bcz we are using loop and its iterating by treaing boject as iterable
 Javascript
C++
ruby
swift by apple
*/

/* console.log(`${key} shortcut is for ${obj[key]}`)
// cpp shortcut is for C++
// rb shortcut is for ruby
// swift shortcut is for swift by apple

*/


}

//**************** for - in with array **************** */


const languages = ["c","cpp","js","java"]

for ( const key in languages)
{
  console.log(key)//=> 0 1 2 3(gives only index values)
}

//Note -> map is not iteratable with for - in loop