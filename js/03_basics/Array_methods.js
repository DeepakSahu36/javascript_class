//filter 

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const filteredarr = arr.filter((num) => num > 4) //observe implicit return
//console.log(filteredarr)

//with forEach

// const newarr = []
// arr.filter((num)=>{
//   if ( num > 4){
//     newarr.push(num)
//   }
// })

// console.log(newarr)

//practise all method

const books = [
  {
    title: "Book One",
    genre: "fiction",
    publish: 1981,
    edition: 2004
  },
  {
    title: "Book Two",
    genre: "Non-fiction",
    publish: 1992,
    edition: 2008
  },
  {
    title: "Book One",
    genre: "fiction",
    publish: 1981,
    edition: 2004
  },
  {
    title: "Book Three",
    genre: "History",
    publish: 1999,
    edition: 2007
  },
  {
    title: "Book Four",
    genre: "Non-fiction",
    publish: 1989,
    edition: 2010
  },
  {
    title: "Book Five",
    genre: "Science",
    publish: 2009,
    edition: 2014
  },
  {
    title: "Book Six",
    genre: "fiction",
    publish: 1987,
    edition: 2010
  },
  {
    title: "Book Seven",
    genre: "History",
    publish: 1986,
    edition: 1996
  },
  {
    title: "Book Eight",
    genre: "Science",
    publish: 2011,
    edition: 2016
  },
  {
    title: "Book Nine",
    genre: "Non-fiction",
    publish: 1981,
    edition: 1989
  }

];

let userBooks = books.filter((bk) => bk.genre == 'History')
userBooks = books.filter((bk) => bk.publish >= 2000)
userBooks = books.filter((bk) => bk.publish >= 1995 && bk.genre == 'History')
//console.log(userBooks)


// map -> apply  calback to all elements and returns array

const mynum = arr.map((num) => num + 10)
//console.log(mynum)


// chaining -> goes top to bottom

const newnum = arr
  .map((num) => num * 10)
  .map((num) => num + 1)
  .filter((num) => num > 15)

 // console.log(newnum)
 

 // Reduce 

 const ar1 = [1,2,3]

 const total = ar1.reduce((acc,curr)=>{
       console.log(`acc: ${acc} and curr : ${curr}`)
       return acc + curr
 },0)
 //console.log(total)

 //  practise 

 const shoppingCart = [
  {
    itemName : 'js',
    price : 99
  },
  {
    itemName : 'java',
    price : 199
  },
  {
    itemName : 'cpp',
    price : 299
  },
  {
    itemName : 'py',
    price : 399
  }
 ]

 const totalPrice = shoppingCart.reduce((acc,curr)=>{
    return acc + curr.price
 },0)

 console.log(totalPrice)