// 1.  Print the multiplication table for 7 (7×1 through 7×12) using a for loop. Format each line as: '7 × 3 = 21'.
for (let i = 1; i <= 12; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

// 2.  FizzBuzz: loop 1 to 50. Print 'Fizz' for multiples of 3, 'Buzz' for multiples of 5, 'FizzBuzz' for both, and the number for everything else.
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log('FizzBuzz');
  } else if (i % 3 === 0) {
    console.log('Fizz');
  } else if (i % 5 === 0) {
    console.log('Buzz');
  } else {
    console.log(i);
  }
}

// 3.  Use a while loop to find the first power of 2 that is greater than 1000. (Start at 1 and keep doubling.)
let power = 1;

while (power <= 1000) {
  power *= 2;
}

console.log(`Power of 2 greater than 1000: ${power}`);

// 4.  Given an array of names, use for...of to print each name, but skip any name shorter than 4 characters using continue.
const names = ['John', 'Doe', 'Chris', 'Sam', 'Joe', 'Nathan', 'Martins'];
for (const name of names) {
  if (name.length < 4) {
    continue;
  }
  console.log(name);
}

// 5.  Use for...in to loop through a product object and print each property in the format 'Property: Value'.
const product = {
  name: 'Headphones',
  price: 59.99,
  brand: 'JBL',
  inStock: true,
};

for (const key in product) {
  console.log(`${key}: ${product[key]}`);
}

// Using a while loop, print 101 - 105
let x = 101;
while (x <= 105) {
  console.log(x);
  x++;
}

// Using a while loop, print 15 - 8 (backwards)
let y = 15;
while (y >= 8) {
  console.log(y);
  y--;
}

// Using a while loop, print from 15 - 30 (Only Odd numbers)
let a = 15;
while (a <= 30) {
  console.log(a);
  a = a + 2;
}
console.log('----------------');

// Using a do while loop, print from 7 - 15 (Only even numbers)
let b = 8;
do {
  console.log(b);
  b = b + 2;
} while (b <= 15);

// Create an array of places and loop out all the items
// using a while loop

let places = ['Tokyo', 'Nigeria', 'Canada', 'America'];
let i = 0;
while (i < places.length) {
  console.log(places[i]);
  i++;
}

// Create an array of technologies and loop through,
// printing everything in the console using the for...of loop

let technologies = ['JavaScript', 'Python', 'React', 'Node.js'];
for (const tech of technologies) {
  console.log(tech);
}

// do the same using a for...of for a string
// "Elevate" and another string
// "With great power comes great responsibility"

for (const letter of 'Elevate') {
  console.log(letter);
}

let quote = 'With great power comes great responsibility';
for (const q of quote) {
  console.log(q);
}

// then print out using for..of as well—print out the index
// and value in this format index: value
for (const [index, value] of technologies.entries()) {
  console.log(`${index}: ${value}`);
}

// create an object of a student, loop through and
// print out in the console

let student = {
  name: 'John',
  age: 16,
  course: 'Computer Science',
};

for (const key in student) {
  console.log(`${key}: ${student[key]}`);
}

// Create a for loop that prints only odd numbers from 3 - 18
// but stop the loop before it gets to 10

for (i = 3; i < 19; i += 2) {
  if (i === 11) break;
  console.log(i);
}

// Create a for loop that prints only even numbers
// from 10 - 20 using the continue statement

for (let i = 10; i <= 20; i++) {
  if (i % 2 !== 0) continue;
  console.log(i);
}
