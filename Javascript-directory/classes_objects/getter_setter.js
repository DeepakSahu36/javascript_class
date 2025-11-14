
// getter and setter are speacial methods that allows you to define how a property is accessed(get) or modified(set) -> they provides more control over object properties

// Using object literals 

const user = {
  fname : "john",
  lname : "Doe",

  get fullName(){
  return `${this.fname} ${this.lname}`
  },

  set fullName(name){
   let part = name.split()
    this.fname = part[0]
    this.lname = part[1]
  }

}

// console.log(user.fullName)
// user.fullName = "hitesh choudhary"
// console.log(user.fullName)


/***** Using Object.defineProperty() ************* */

const obj = {
  _temperature : 0
}

Object.defineProperty(obj,'temperature',{
  get : function(){
    return `${this._temperature} c`
  },
  set : function(value){
    this._temperature = value
  }
})

obj.temperature = 24
console.log(obj.temperature)

// in class
class Circle {
  constructor(radius){
    this._radius = radius;
  }

  get area(){
    return Math.PI * this._radius ** 2;
  }
  set radius(value){
this._radius = value
  }
}
 const circle = new Circle(5)
 console.log(circle.area)
 circle.radius = 10
 console.log(circle.area)

 /*
 Key Notes
 -----------
 -> Getter are called when you read a property (ex obj.prop)
 -> Setter are called when hyou assign a value (ex obj.prop = value)
 -> Use _prefix (ex _temperature) for "internal" properties to avoid naming conflicts

 */



// // using  Object.defineProperty()

// function User(id,pwd){
//   this._userid = id
//   this._password = pwd
   
//   Object.defineProperty(this,"userId",{
//      get : function(){

//       let part = this._userid.split(' ',1)

//       return part.join()

//      },
//      set : function(value){
//        this._userid = `${value} ${78}`
//      }
//   })
// }

// const p1 = new User('depp@3',"miki")
// console.log(p1.userId)
//  p1.userId = "mikli"
// console.log(p1.userId)
//  console.log(p1._userid)



