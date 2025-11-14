// IIFE -> imediately invoked function Expression
//To perform task immediately - DB CONNECT
//  to fight global scope poluition

//syntax => (write_function_here)(_call_function_directly)

// (function(){
//   console.log('BD Connected');
// })();

(function chai(){  //Named IIFE
  console.log('DB connected 2')
})(); //** after call IIFE dont't  forget to add ; to end execution */

(()=> console.log('Db connect'))();

//passing argument to IIFE

( (name) => {  //Unnamed IIFE/simple IIFE
  console.log(`DB connect to ${name}`)
})('hitesh'); //DB connect to hitesh