//*************** reduce() ******************** */

const myNums = [1,2,3]
// const myTotal = myNums.reduce( function (acc,curr) {
//   console.log(`acc: ${acc}, curr: ${curr}`)
//   return acc + curr
// }, 3)

//console.log(myTotal) /* =>acc: 3, curr: 1
// acc: 4, curr: 2
// acc: 6, curr: 3
// 9
// */

//* using arrow function 

const myTotal = myNums.reduce( (acc,curr) => acc + curr, 0)

//console.log(myTotal)

//**Example ************ */

const shoppingCart = [
  {
    itemName : "js course",
    price : 2999
  },
  {
    itemName : "python",
    price : 5999
  },
  {
    itemName : "Data science",
    price : 4999
  }
]

const totalPrice = shoppingCart.reduce( (acc,item) =>acc + item.price,0)
console.log(totalPrice)

