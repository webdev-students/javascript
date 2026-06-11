// while loops
let number = 1;
while (number <= 10) {
  console.log(number);
  number++;
}
// 2 - 5
let count = 2;
while (count <= 5) {
  console.log(count);
  count++;
}
// even numbers from 2 - 20
let counter = 2;
while (counter <= 20) {
  console.log(counter);
  counter = counter + 2;
}
// do while
let num = 1;
do {
  console.log(num);
  num++;
} while (num <= 5);

// Using a while loop, print 5 - 10
let x = 5;
while (x <= 10) {
  console.log(x);
  x++;
}
// using a while loop, print 3 - 7
let y = 3;
while (y <= 7) {
  console.log(y);
  y++;
}
// Using a do while loop, print 10 - 5 (backwards)
let a = 10;
do {
  console.log(a);
  a--;
} while (a >= 5);

// Using a while loop, print from 10 - 20 (Only Odd numbers)
let b = 11;
while (b < 20) {
  console.log(b);
  b = b + 2;
}

// Create an array of courses and loop out all the items using a while loop
// in this format 1. course
const courses = ['html', 'css', 'javascript'];
let c = 0;
while (c < courses.length) {
  console.log(`${c + 1}. ${courses[c]}`);
  c++;
}

// for of - with arrays
const places = ['America', 'Poland', 'Nigeria', 'Uk'];
for (const place of places) {
  console.log(place);
}

// for of - with strings
const term = 'Create';
for (const letter of term) {
  console.log(letter);
}

// index and value
for (const [index, place] of places.entries()) {
  console.log(`${index}: ${place}`);
}

// for in
const person = {
  name: 'John',
  level: 'Advanced',
  age: 20,
};

for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}

// break
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;
  console.log(i);
}

for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}
