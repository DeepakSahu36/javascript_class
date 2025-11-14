class User{
  constructor(username){
  this.username = username
  }

  logMe(){
    console.log(`Username: ${this.username}`)
  }

  static createId(){
    return '123'
  }
}


const hitesh = new User("hitesh") //if we don't want to give access some method to instances then use static keyword
//console.log( hitesh.createId()) //Error: not accessible with instances also

class Teacher extends User {
  constructor(username, email){
    super(username)
    this.email = email
  }
}

const iphone = new Teacher('iphone', 'i@phone.com')
iphone.logMe()
iphone.createId()//Error: not accessible with child class also