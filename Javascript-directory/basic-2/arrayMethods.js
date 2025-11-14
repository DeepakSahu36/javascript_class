// const books = [
//   {
//     title: "Book One",
//     genre: "fiction",
//     publish: 1981,
//     edition: 2004
//   },
//   {
//     title: "Book Two",
//     genre: "Non-fiction",
//     publish: 1992,
//     edition: 2008
//   },
//   {
//     title: "Book One",
//     genre: "fiction",
//     publish: 1981,
//     edition: 2004
//   },
//   {
//     title: "Book Three",
//     genre: "History",
//     publish: 1999,
//     edition: 2007
//   },
//   {
//     title: "Book Four",
//     genre: "Non-fiction",
//     publish: 1989,
//     edition: 2010
//   },
//   {
//     title: "Book Five",
//     genre: "Science",
//     publish: 2009,
//     edition: 2014
//   },
//   {
//     title: "Book Six",
//     genre: "fiction",
//     publish: 1987,
//     edition: 2010
//   },
//   {
//     title: "Book Seven",
//     genre: "History",
//     publish: 1986,
//     edition: 1996
//   },
//   {
//     title: "Book Eight",
//     genre: "Science",
//     publish: 2011,
//     edition: 2016
//   },
//   {
//     title: "Book Nine",
//     genre: "Non-fiction",
//     publish: 1981,
//     edition: 1989
//   }

// ];

// const userBooks = books.filter((bk)=> bk.genre === "History")
// const userBooks = books.filter((bk)=> bk.publish >= 2000)
// const userBooks = books.filter((bk)=> bk.publish >= 1995 && bk.genre === "History")
// console.log(userBooks)



/************ map method ****************** */

//const myNums = [1,2,3,4,5,6,7,8,9,10]

//const newNums = myNums.map((num) => (num + 10) )

// method chaining 

// const newNums = myNums.map((num) => (num * 10) ).map((num)=> num + 1).filter((num) => num >= 40)
// console.log(newNums)


/************************************ reduce() *****************************/

const myNums = [1,2,3]
const mytotal = myNums.reduce((acc,curr)=>{
  console.log(acc,curr)         
  return acc + curr

},0)
console.log(mytotal)
