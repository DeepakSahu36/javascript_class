//Inheritance
class User{
  constructor(username){
    this.username =  username
  }

  logMe(){
    console.log(`Username is : ${this.username}`)
  }
}
                    
class Teacher extends User{  // extends keyword use to inherit property and methods of parent class
  constructor(username, email, password ){
   super(username) //parent class will initializw the value
    this.email = email
    this.password = password
  }

  addCourse(){
    console.log(`A new course was addedby ${this.username}`);
  }
}

const t1 = new Teacher('hitesh', 'chai@gmail.com', '234')
t1.addCourse() //available
t1.logMe() //available

const masalchai = new User('masalachai')
//masalchai.addCourse() //Error: not exist 
//masalchai.logMe()

console.log(t1 === masalchai) //false
console.log(t1 instanceof User)
