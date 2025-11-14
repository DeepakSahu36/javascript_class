function outer() {
  //local scope of outer
  //also lexical scope of inner
  function inneer() {
    // local scope of innner
    //local scope can use variables and functions of its own and as well as from its lexical scope
  }

  //lexical scope means the scope outside of function
  //lexical scope or outer scope of a function can't access variables and functions of inner scope 
}



function Outer() {
  let name = "hitesh"
  function Inner() {
    let age = 23
    console.log(`My name is ${name} and i am ${age} years old`)
    // name accessed from lexical scope
  }

  Inner()
}
Outer()


function Parent(){
  let user = "miki"
 return  function Child(){
    console.log(`Hii,`,user)
  }
}


let closerHolder = Parent();
closerHolder() // here not only function returns but function returns with its lexical scope thats why user is still accessible 



