//Knowing window object 

console.log(window)
//VM3283:1 Window {window: Window, self: Window, document: document, name: '', location: Location, …}

//inside window object document is also a object

console.log(window.document)
//VM3536:1 #document (http://127.0.0.1:3000/DOM/index.html)<!DOCTYPE html><html lang=​"en">​<head>​…​</head>​<body>​…​</body>​</html>​

/* document object brings our html document inside console */

//we can alos access

console.log(document)
//VM3848:1 #document (http://127.0.0.1:3000/DOM/index.html)

//Now to access any elemnt by his id

document.getElementById('myid')
//<h1 id=​"myid" class=​"myclass">​…​</h1>​


//accessing element by class
document.getElementsByClassName('myclass')
//HTMLCollection [h1#myid.myclass, myid: h1#myid.myclass]

//confirming id name and class name
document.getElementById('myid').id
'myid'
document.getElementById('myid').className
'myclass'
//using get attribut to know class value
document.getElementById('myid').getAttribute('class')
'myclass'
document.getElementById('myid').getAttribute('id')
'myid'

//set new attribute inside element 

document.getElementById('myid').setAttribute('class','heading')

//its overwrite original class name to set multiple class

document.getElementById('myid').setAttribute('class','myclass heading')

//as we know all the elemets are treated as object so lets access

const myObj = document.getElementById('myid')

myObj.style.backgroundColor = 'red'
'red'
myObj.style.padding = '10px'
'10px'
myObj.style.borderRadius = '10px'
'10px'


myObj.innerText //only text
'THis is heading'
myObj.innerHTML //shows hiding element
'THis is heading<span style="display: none">this is span</span>'
myObj.textContent //showing hiding text
'THis is headingthis is span'

//select element by using query selector

document.querySelector('#myid')
//<h1 id=​"myid" class=​"myclass">​…​</h1>​
document.querySelector('.myclass')
//<h1 id=​"myid" class=​"myclass">​…​</h1>​

document.querySelector('input[type="password"]')
//<input type=​"password">​

document.querySelector('p:first-child')

document.querySelector('ul')
//<ul>​…​</ul>​

//store in a varible
undefined
const mulist = document.querySelector('ul')
    
//mylist.querySelector('li')
//VM6852:1 Uncaught ReferenceError: mylist is not defined
  //  at <anonymous>:1:1
//(anonymous) @ VM6852:1Understand this error
mulist.querySelector('li')
//<li>​…​</li>​
//you can also store the result

const turnGreen = mulist.querySelector('li')

turnGreen.style.backgroundColor = "green"
'green'
turnGreen.style.padding = "10px"
'10px'
//getting content

turnGreen.innerText
'One'
//over writting the content

turnGreen.innerText = "six"
'six'

//to get multiple selections

document.querySelectorAll('li')
NodeList(3) [li, li, li]
//this looks like array but not pure array 

const tempList = document.querySelectorAll('li')

//this is not possible(it notr a pure array)

tempList.style.color ='green'
//VM8192:1 Uncaught TypeError: Cannot set properties of undefined (setting 'color')
 //   at <anonymous>:1:22
//(anonymous) @ VM8192:1Understand this error
//we can apply on individual

tempList[0].style.color = "red"
'red'

const myHead = document.querySelectorAll('h1')
undefined
myHead.style.color = 'green'
/*VM8939:1 Uncaught TypeError: Cannot set properties of undefined (setting 'color')
    at <anonymous>:1:20
(anonymous) @ VM8939:1Understand this error
*/
//we can't do this bcz we have to follow the concept

myHead[0].style.color = 'green'
'green'

//using for Each
tempList.forEach(function (l) {
  l.style.backgroundColor = "green"
})


document.getElementsByClassName('list-item')
//HTMLCollection(4) [li.list-item, li.list-item, li.list-item, li.list-item]0: li.list-item1: li.list-item2: li.list-item3: li.list-itemlength: 4[[Prototype]]: HTMLCollectionitem: ƒ item()length: 1name: "item"arguments: (...)caller: (...)[[Prototype]]: ƒ ()[[Scopes]]: Scopes[0]length: (...)namedItem: ƒ namedItem()length: 1name: "namedItem"arguments: (...)caller: (...)[[Prototype]]: ƒ ()[[Scopes]]: Scopes[0]constructor: ƒ HTMLCollection()Symbol(Symbol.iterator): ƒ values()length: 0name: "values"arguments: (...)caller: (...)[[Prototype]]: ƒ ()[[Scopes]]: Scopes[0]Symbol(Symbol.toStringTag): "HTMLCollection"get length: ƒ length()[[Prototype]]: Objectconstructor: ƒ Object()hasOwnProperty: ƒ hasOwnProperty()isPrototypeOf: ƒ isPrototypeOf()propertyIsEnumerable: ƒ propertyIsEnumerable()toLocaleString: ƒ toLocaleString()toString: ƒ toString()valueOf: ƒ valueOf()__defineGetter__: ƒ __defineGetter__()__defineSetter__: ƒ __defineSetter__()__lookupGetter__: ƒ __lookupGetter__()__lookupSetter__: ƒ __lookupSetter__()__proto__: (...)get __proto__: ƒ __proto__()set __proto__: ƒ __proto__()
//we can't ally foreach on html collection bcz its not a nodelist

const tempClassList = document.getElementsByClassName('list-item')

tempClassList.forEach(function(li){
    console.log(li)
})
//M9960:1 Uncaught TypeError: tempClassList.forEach is not a function
 //   at <anonymous>:1:15
//(anonymous) @ VM9960:1Understand this error
//to do this we have to convert 

Array.from(tempClassList)
//(4) [li.list-item, li.list-item, li.list-item, li.list-item]0: li.list-item1: li.list-item2: li.list-item3: li.list-itemlength: 4[[Prototype]]: Array(0)at: ƒ at()concat: ƒ concat()constructor: ƒ Array()copyWithin: ƒ copyWithin()entries: ƒ entries()every: ƒ every()fill: ƒ fill()filter: ƒ filter()find: ƒ find()findIndex: ƒ findIndex()findLast: ƒ findLast()findLastIndex: ƒ findLastIndex()flat: ƒ flat()flatMap: ƒ flatMap()forEach: ƒ forEach()includes: ƒ includes()indexOf: ƒ indexOf()join: ƒ join()keys: ƒ keys()lastIndexOf: ƒ lastIndexOf()length: 0map: ƒ map()pop: ƒ pop()push: ƒ push()reduce: ƒ reduce()reduceRight: ƒ reduceRight()reverse: ƒ reverse()shift: ƒ shift()slice: ƒ slice()some: ƒ some()sort: ƒ sort()splice: ƒ splice()toLocaleString: ƒ toLocaleString()toReversed: ƒ toReversed()toSorted: ƒ toSorted()toSpliced: ƒ toSpliced()toString: ƒ toString()unshift: ƒ unshift()values: ƒ values()with: ƒ with()Symbol(Symbol.iterator): ƒ values()Symbol(Symbol.unscopables): {at: true, copyWithin: true, entries: true, fill: true, find: true, …}[[Prototype]]: Object
//string in variable

const myConvertedArr = Array.from(tempClassList)



myConvertedArr.forEach(function(lpara) {
    console.log(lpara);
})
/*
VM10362:2 <li class=​"list-item">​::marker​"One"</li>​
VM10362:2 <li class=​"list-item">​…​</li>​
VM10362:2 <li class=​"list-item">​…​</li>​
VM10362:2 <li class=​"list-item">​…​</li>​
*/

//change the color

myConvertedArr.forEach(function(lpara) {
  lpara.style.color = "orange"
})

//getting node list and applying styles

myH2.forEach(function (h){
  h.style.color = 'red';  
  h.style.backgroundColor = 'green';
  h.style.padding = '10px';
})


/*

Feature          HTMLCollection           NodeList
---------       -----------------         ------------
Contents       HTML elements only         Elements,text nodes,comment Node

-------------------------------------------------------------------------------------------------------

Liveness        Always live               Can be live(else.g..,childnodes)or static (e.g..,querySelectorAll)

--------------------------------------------------------------------------------------------------------

Access         By index, id, or name        By index only

----------------------------------------------------------------------------------------------------------

Methods        item(), namedItem()         forEach() (often available), item()

----------------------------------------------------------------------------------------------------------

Obtained by      getElementsByClassName(),  childNodes, querySelectorAll()
                getElementsByTagName() 
*/ 

/*
"Live" collection matlab: agar aap DOM (HTML page) me koi naya element add ya remove karte ho,
to wo collection automatically update ho jaata hai.

"Static" collection matlab: wo ek snapshot (photo) jaisa hota hai —
jab aapne us time liya, bas usi waqt ke elements dikhayega,
baad me agar DOM me kuch add/remove hua to wo update nahi hoga.

*/


