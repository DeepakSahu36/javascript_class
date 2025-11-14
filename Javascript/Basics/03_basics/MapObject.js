//Map -> is a data structure that stores key-value pairs, where each key is unique. it is simillar to object but has some advantrages:
/* ->Inserts keys in the order they were added
-> Allows keys of any type, not just string and symbols.(including objects,function,and primitives)
->Provides better performance when dealing with large datasets.

*///Map() constructor allows two ways to create a Map in js
//Map provides different mathod to add data,retrive data,delete data and apply operation on data

//Creating  a Map
const myMap = new Map();
//console.log(myMap)  // -> Map(0) {} empty map

//Adding Entries ( set())
myMap.set("name","Alice"); //-String key
myMap.set(1,"Number One"); //Number key
myMap.set({id:1},"object key");//object key

//Getting Values ( get())

//console.log(myMap.get("name")); //-> "Alice"
//console.log(myMap.get(1)); // -> "Number One"

//Checking if a key Exist ( has())
//console.log(myMap.has("name")); // true
//console.log(myMap.has("age")); //false

//Deleting an Entry ( delete() )

//myMap.delete(1);//Removes the key '1'
//console.log(myMap) // Map(2) { 'name' => 'Alice', { id: 1 } => 'object key' }


//Clearing the Map ( clear())
//myMap.clear(); //Removes all entries


//Getting the Size ( size )

//console.log(myMap.size) // Number of entries ->0(bcz all the keys have been cleared before)

/*************** Iterating Over a Map ************************ */
//1.using for....of
// for ( const [key,value] of myMap)
// {
//   console.log(key,value)
// }

//2.using forEach()
// myMap.forEach( (value,key) => {
//   console.log(key, value);
// });

//Getting keys,Values, or Entries

// console.log([...myMap.keys()]);//all keys
// console.log([...myMap.values()]);// all values
 //console.log([...myMap.entries()]);// all [key, value] pairs

// when to  use 
//->keys of any type(not just string)
//-> reliable insertin order
//->Frequent addition /deletion                                                                                                          

// -> passing an array to new Map
let anotherMap = new Map([
  ["name", "hitesh"],
  ["age",30],

])

console.log(anotherMap)