class User {
  static num = 1000
  constructor(username){
   this.username = username
  }

  logMe(){
    console.log(`Username : ${this.username}`);
  }

  printNum(){
    console.log(num)
  }

 static createId(){
    return `123`
  }
}

// console.log(User.createId())
// console.log(User.num)

const hitesh = new User("Hitesh")
 console.log(hitesh.createId())
 console.log(hitesh.num)

class Teacher extends User{
  constructor(username, email){
   super(username)
    this.email = email
  }
}

const t1 = new Teacher("Rahul","pink@jhfj.vom")
//console.log(t1)
// console.log(t1.logMe())
//  console.log(t1.createId())
//  console.log(t1.num)
