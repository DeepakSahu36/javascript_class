let user = {
  name : 'sri',
  greet: function(){
    console.log(this)
  }
}
// user.greet()

// function one(){
//   //console.log(this)
  
// let funexp =  () =>{
// console.log(this)
// }
// funexp();
// }
// one();



function simple(){
  console.log(` ny name is ${this.name}`)
}



let myobj = {
  name : "srikant",
  age : 56,

}
 
simple.call(myobj)

