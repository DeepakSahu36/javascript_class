//Immediately Invoked Function Expression ( IIFE )
//-> reduces global polution
//need to immediate call (db connection)

//Synatx -> (function_definition)(funcation_execution);->*** semicolon is must to terminate the function execution

//declaration

(function chai(){
  //*** Named IIFE */
  console.log("DB Connect")  //=> DB Connect
})(); //;-> execution terminator

( (name) => {
  //simple IIFE(Unnamed IIFE)
  console.log(`my name is: ${name}`) //=> my name is: hitesh
})("hitesh");