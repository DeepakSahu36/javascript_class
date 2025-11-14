 let numbers = [100,200,300,400,500]

//console.log(typeof numbers[Symbol.iterator])

//let iter = str[Symbol.iterator]();

/*
iter.next()
iter.next()
console.log("BHjksbf")
console.log("BHjksbf")
console.log("BHjksbf")
console.log(iter.next().value)
console.log(iter.next().done) // if element exist it returns false else true

*/

// iterationg all the values for large dataset



/*
let result = iter.next()

while(!result.done){
  console.log(result.value)
  result = iter.next()

}

*/

// Building own iterator

function numberIterator(arr){
let nextNum = 0;
return {
  next(){
    if (nextNum < arr.length) {
       return {
        value :arr[nextNum++],
        done : false
       }
    } else {
      return {
        value :arr[nextNum++],
        done : true
      }
      
    }  
  }
}
}

let num = numberIterator(numbers)
//console.log(num)

console.log(num.next().value)



