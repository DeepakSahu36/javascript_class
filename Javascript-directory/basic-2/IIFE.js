// Immediately Invoked Function Exprrssion ( IIFE )

// syntax -> (function_definition)(function_call)

(function chai(name){
  console.log(`DB CONNECTED ${name}`)
})('hitesh');

(function (){
  console.log('DB CONNECTED 2')
})();

( () => {
  console.log('DB CONNECTED 3')
} )()