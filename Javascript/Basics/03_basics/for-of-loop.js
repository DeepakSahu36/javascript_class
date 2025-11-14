// for of
// ["","",""]
//[{},{},{}]
//syntax 
// for (const element of object) { -> object refers to anything on which we want to iterate like-<array,string...
  
// }


//Declaration

const arr = [ 1, 2, 3, 4, 5 ]

for ( const num of arr)
{
 // console.log(num) //=>1,2,3,4,5
}

const myarr = "Shyam baba"
for ( const char of myarr)
{
  //console.log(char)//-> S h y a m  b a b a
}

/*********************** Map ******************** */
const mymap = new Map()
//console.log(mymap) //=>Map(0) {}
mymap.set('In',"India")
mymap.set('USA', "United States of America")
mymap.set('Fr',"France")
mymap.set('In',"India") //=>duplicates will be reomve automatically

// console.log(mymap) //=>Map(3) {
//   'In' => 'India',
//   'USA' => 'United States of America',
//   'Fr' => 'France'
// }

for (const key of mymap)
{
 /*console.log(key)/* =>                                    
 [ 'In', 'India' ]
 [ 'USA', 'United States of America' ]
 [ 'Fr', 'France' ]
  */

}



//to destructure
for (const [key,value] of mymap)
{
 /* console.log(key ,"-" ,value)

 In - India
USA - United States of America
Fr - France

*/
}


//for of with object

const myobj = {
  game : 'NFS',
  game2 : 'spider'
}

for ( const key of myobj)
{
  //console.log(key)  //=>myobj is not iterable
}