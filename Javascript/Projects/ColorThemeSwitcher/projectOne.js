const buttons = document.querySelectorAll('.button')
const body = document.querySelector('body')

buttons.forEach(function (button) {
  // console.log(button);
  button.addEventListener('click', function (event) {

    // console.log(event)
    // console.log(event.target)//to tergeting which object

    // if (event.target.id === 'grey') {
    //   body.style.backgroundColor = 'grey';
    // }
    // if (event.target.id === 'yellow') {
    //   body.style.backgroundColor = 'yellow';
    // }
    // if (event.target.id === 'pink') {
    //   body.style.backgroundColor = 'pink';
    // }
    // if (event.target.id === 'brown') {
    //   body.style.backgroundColor = 'brown';
    // }
    // if (event.target.id === 'purple') {
    //   body.style.backgroundColor = 'purple';
    // }

    //Using Switch case

    switch(event.target.id)
    {
      case 'grey' : body.style.backgroundColor = 'grey';
                    break;
      case 'yellow' : body.style.backgroundColor = 'yellow';
                    break;
      case 'pink' : body.style.backgroundColor = 'pink';
                    break;
      case 'brown' : body.style.backgroundColor = 'brown';
                    break;
      case 'purple' : body.style.backgroundColor = 'purple';
                    break;
    }

  })
})