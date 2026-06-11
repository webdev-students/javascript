// Define a function
function greet(name) {
  return `Hello, ${name}`;
}

// Call (invoke) the function
console.log(greet('Nathan'));
console.log(greet('Martins'));

// Parameters, Arguments, and return
// Parameters are placeholders like a, b
function add(a, b) {
  return a + b;
}

// Arguments are the actual values (1, 2) you pass when calling the function
const result = add(1, 2);
console.log(result);

function check(n) {
  if (n < 0) return 'Negative';
  if (n === 0) return 'Zero';
  return 'Positive';
  console.log('Never runs');
}

console.log(check(0));

function sayHello() {
  console.log('Hello');
}

const greeter = sayHello();
console.log(greeter);

// Default parameters
function welcome(name = 'John', greeting = 'Welcome') {
  return `${greeting}, ${name}!`;
}

console.log(welcome());
console.log(welcome('Josh'));
console.log(welcome('James', 'Hello'));
console.log(welcome(undefined, 'Hello'));

// Rest parameters
function sum(...numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n; // total = total + n
  }
  return total;
}

console.log(sum(1, 2, 3));
console.log(sum(10, 20, 30));
console.log(sum(5));

// Create a function called multiply with 2 parameters (x, y) and return the multiplied value of
// those parameters

function multiply(x, y) {
  return x * y;
}

console.log(multiply(5, 6));

// Create a function called divide with 2 parameters (x, y) and return the divided value of
// those parameters
function divide(x, y) {
  return x / y;
}

console.log(divide(4, 2));

// Arrow function - modern shorthand (ES6+)
const summation = (a, b) => {
  return a + b;
};

console.log(summation(10, 5));

const root = (n) => n * n; //single param - no () needed
const rootTwo = (m, n) => m + n; //multiple params - () required
const rootThree = () => 'Hello'; // no params - () required

console.log(root(4));
console.log(rootTwo(4, 6));
console.log(rootThree());
