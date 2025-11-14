//switch -> to check multiple values

/*     Syntax

switch (key) {  -> key should be a number or string

  case value:
    
    break;

  default: -> default is optional
    break; -> break is also optional with default   
}

*/

//declaration

const month = "mar"
switch(month){
  case "jan" : console.log("january")
  break;

  case "feb" : console.log("february")
  break;

  case "sep" : console.log("september")
  break;

  case "mar" : console.log("march")
  break;

  case "dec" : console.log("decemeber")
  break;

  default : console.log("kuch acha likho yaar")
}
//->O/p =>march

//for Number input

const monthNumber = 2

switch (monthNumber) {
  case 1 : console.log("january")
  break;

  case 2 : console.log("february")
  break;

  case 3 : console.log("march")
  break;

  default:console.log("Bhai bas karo yaar")
    break;
}
 //O/p => february
