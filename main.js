// window.alert('Welcome to Javascript');
// window.prompt("What's your name?");

// Making changes to our HTML File using Javascript
// Using JS's queryselector and the HTML's tag selector
const variable1 = document.querySelector('#id'); // for IDs
const variable2 = document.querySelector('.class'); // for Classes

// Using getElementBy
const variable3 = document.getElementById('id'); //ID
const variable4 = document.getElementsByClassName('class'); //Class
const variabel5 = document.getElementsByTagName('tagName'); //Tagname

const header = document.querySelector('header'); // Tags
// Adding styles with JS
header.style.backgroundColor = 'cyan';
header.style.padding = '10px';

// task 1:
// change the background color of the first section using its id
// and queryselector
// and give it a padding of 10px
const rootSection = document.querySelector('#root');
rootSection.style.backgroundColor = 'orange';
rootSection.style.padding = '10px';

// task 2:
// change the background color of the second section using its id
// (getelementby)
// and give it a padding of 10px
const gameSection = document.getElementById('game');
gameSection.style.backgroundColor = 'skyblue';
gameSection.style.padding = '10px';

function signUp() {
  const userName = document.getElementById('username').value;
  const msg = document.getElementById('welcomeMsg');

  msg.textContent = `Welcome, ${userName}`;

  //   window.alert(`Welcome aboard, ${userName}`);
}

// changing the html content using javascript
let logoContent = document.querySelector('.logo');
// logoContent.textContent = 'JS Course';
logoContent.innerHTML = '<h2>JS <em>Course</em></h2>';

function solver() {
  // variable to store the user's first value
  const num1 = document.querySelector('#value1').value;
  // variable to store the user's second value
  const num2 = document.querySelector('#value2').value;
  // the result
  const result = Number(num1) + Number(num2);

  // variable to hold the html element where the answer
  // would be displayed
  const answerBox = document.querySelector('#answer');

  answerBox.textContent = `Answer: ${result}`;
}
