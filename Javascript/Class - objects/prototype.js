
// let myName = "hitesh         "
// let myChannel = "chai    "

// console.log(myName.length)
//console.log(myName.trueLength)

let myHeroes = ['thor', 'spider']

let heroPower = {
  thor : 'hammer',
  spiderman : 'sling',

  getSpiderPower : function(){
    console.log(`Spider power is : ${this.spiderman}`)//ISSI KE BAARE ME BAAT KARNE KE LIYE 
  }
}

//heroPower.hitesh() -> we can't access this 
//let's set inside main object

Object.prototype.hitesh = function() {
  console.log('hitesh is present in all object')
}

Array.prototype.heyhitesh = function(){
  console.log('hitesh says hello')
}


// //lets access it again
// heroPower.hitesh();
// myHeroes.hitesh();


//Heroes.heyhitesh() //only accessible for array 
// heroPower.heyhitesh()


/***************** Inheritance ************************ */

const Teacher = {
  makeVideo : true,
}

const TeachingSupport = {
  isAvailable : false,                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
}

const TASupport = {
  makeAssignment : 'Js assignment',
  fullTime: true,

  //linking 2 object 

  __proto__ : TeachingSupport,
  getall: function(){
    console.log(this)
  }

}

// console.log(TASupport.isAvailable)//accessible 

// also can do outside of the object
TASupport.__proto__ = Teacher //we can define only one prototyped object 

//Modern Syntax
Object.setPrototypeOf(TeachingSupport, Teacher)


//our challange

let mystr = " chaiaurcode   "

String.prototype.trueLength =function(){
   console.log(this)
 console.log(`Truelength is : ${this.trim().length}`)
}

mystr.trueLength() //11
'   ter  '.trueLength(); //3

