//javascript me function execution context(this ki value) ko control karne ke liye use hota hai

// .call() Method
//Aim -> kisi function ko kisi specific this value ke saath call karna
//Syntax -> function.call(thisArg, arg1, arg2,...)

// function greet(age, city){
//   this.age = age
//   this.city = city
//   console.log(' hii called')

// }


// const myobj = {
//   name: 'deepak',
// }

// greet.call(myobj,23,'surat')

// console.log(myobj)



// const obj = {
//   name:'',
//   age:undefined,
//   city:'',
//   assign: function(name, age, city){
//      this.name = name 
//      this.age = age
//      this.city = city
//      console.log(' hello called')
//      console.log(this)
//   }
// }

// obj.assign('Deepak', 22, ' surat')

//console.log(obj)

/******************** Understand example **************** */

const person1 = {
  name: 'Rahul',
  greet: function (age, city) {
    console.log(`hello i am ${this.name} age ${age} from ${city}`)
  }
}; 

const person2 = {
  name: 'priya'
};

const person3 = {
  name: 'deepak'
};


//person1 kaa greet method person2 ke liye use 
person1.greet.call(person3, 34, 'surat')
person1.greet.call(person2, 23, 'delhi'); //=> hello i am priya age 23 from delhi
//ek object kaa method dushre object par apply karna 
//this ki value ko explicitly set karna

/**************** apply() ********************** */
//just like .call() but takes arguments as array format
//syntax: function.apply(thisArg, [argsArray])

function introduce(skill1, skill2, skill3) {
  console.log(`${this.name}, knows ${skill1}, ${skill2},${skill3}`)
}

const person = {
  name: 'Amit'
};

const skills = ['React', 'javascript', 'c++']

//introduce.apply(person, skills); //Amit, knows React, javascript,c++

// array form me argument pass karna 
//variable number of arguments handle karna


/***************** bind() ************************** */
//bind() ek naya function banata hai jisme this ki value hamesha fixed ( Bandhi hui)rahai hai

const User = {

  name: 'rahul',
  greet: function () {
    console.log('Namaste me ' + this.name + ' hun')
  }
};

//bina bind ke 

const greetFunc = User.greet;
//greetFunc() //Namaste me undefined hun(this kho gaya)

// bind kaa use karke

const boundGreet = User.greet.bind(User)
//boundGreet()  //Namaste me rahul hun

/*
Need kyun padi 

javascript me  this ki value function kese call ho rahi hai us par depend karti hai jab ham:
this ki value execution context ke creation time me decide hota hai
//********* function context 
-> Simple Call : window(non strict mode), undefined (strict mode)
-> Method Call : jis object par method call hua
-> new : naya created object  
-> call/apply/bind :explicitly passsed object      
 
-----------------------------------------------------------------------
-> kisi object ke method ko kisi variable me store karte hai
-> call back function ke rup me pass karte hai
-> setTimeout/ setIntervals me use karte hai

 // to this kaa context khoo jata hai | bind isi problem ko solve karta hai
 ->jav v a saa lage ki sih function me this kho raha hai - bind() kaa use kare
 ->jav app kisi function kaa kuch hissa fix karna chahe - bind() kaa use kare
 ->jav app function ko baad me chalana chahe

*/

//3 main use of binding
//1.this ko fix karna

const car = {
  brand : 'tata',
  display : function (){
    console.log(this.brand)
  }
};

//problem: 
//setTimeout(car.display, 1000); //undefined this kho gaya
//solution:
//setTimeout(car.display.bind(car), 1000); // tata ( this sahi rahata hai)

// 2. Function Currying (kuch arguments fix karna)

function multiply(a, b){
  return a*b;
}

//2 se hamesha multiple karne bala function banaye 

const double = multiply.bind(null, 2);
// console.log(double(5));//10
// console.log(double(7));//14

// 3. Event Handler me this ko banaye rakhna

  const cart = {
  items : [],
  addItem : function (item){
      this.items.push(item)
      console.log(`${item} added to cart`)
  },
 
  showItem : function(){
      console.log(`All items are : ${this.items.join(', ')}`)
  }
 
};

 document.querySelector('.mango').addEventListener('click',cart.addItem('Mango 🥭'));
 document.querySelector('.apple').addEventListener('click',cart.addItem('Apple 🍎'));
 console.log(cart.showItem())

  /* in this case cart.addItme method wil be called directly and not dependent on user */


//  document.querySelector('.mango').addEventListener('click',cart.addItem.bind(cart,'Mango 🥭'));

//  document.querySelector('.apple').addEventListener('click',cart.addItem.bind(cart,'Apple 🍎'));

//  document.querySelector('.showcart').addEventListener('click',cart.showItem.bind(cart));

// Practise 



