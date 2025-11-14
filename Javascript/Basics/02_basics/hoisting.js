  //************************* Variable hoisting ****************** */

  //console.log(b) // we can't access let variable  before declaration(variable hoisting)
  
  //console.log(vh) //=> we can access but result will be undefined

 // console.log(ch) // => Cannot access 'ch' before initialization


  
 let lh = 10

 var vh  = 20 

 const ch = 30


 /************************** Function hoisting **************************** */
 /********* Normal function 
  
 console.log( addOne(5)) // => addOne(5) 

 function addOne(num)   //-> this declaration supports hoisting
 {
  return ( num + 1 )
 }

  */

 /* function expresion */
 console.log(addTwo(5)) //=> Cannot access 'addTwo' before initialization(does not supports hoisting)
  
  const addTwo = function(num)
  {
    return ( num + 2)
  }
  
