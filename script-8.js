function signUp() {
  const userName = document.querySelector('#username').value;

  const welcomeBox = document.querySelector('#welcomeMsg');

  welcomeBox.textContent = `Welcome, ${userName}`;
}

function solver() {
  const num1 = document.getElementById('value1').value;
  const num2 = document.getElementById('value2').value;
  const result = Number(num1) + Number(num2);

  const answerBox = document.getElementById('answer');
  answerBox.textContent = `Answer: ${result}`;
}
