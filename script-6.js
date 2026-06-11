// using a for loop
// print in the console a loop from 1 to 5

for (let i = 1; i < 6; i++) {
  //   console.log(i);
}

// Using a for loop
// print in the console, looping from 10 to 1 (backwards)
for (let i = 10; i > 0; i--) {
  //   console.log(i);
}

// Loop through an array by index
const lang = ['html', 'css', 'javascript', 'nodejs'];
console.log(lang); // printing the entire array
console.log(lang.length);
console.log(lang[0]);
// print only "javascript"
console.log(lang[2]);
// print only "nodejs"
console.log(lang[3]);
for (let i = 0; i < lang.length; i++) {
  console.log(`${i + 1}. ${lang[i]}`);
  // i is 0: 1. html
  // i is 1: 2. css
  // i is 2: 3. javascript
  // i is 3: 4. nodejs
}

// Task: Create an array called courses with 6 courses in it
// e.g. cybersecurity, frontend, backend
// Loop through the array by index and print out each one of them in
// the console in this format (1.) ...
const courses = [
  'cybersecurity',
  'frontend',
  'backend',
  'data sience',
  'project mgmt',
  'devops',
];
console.log(courses[5]);

for (let i = 0; i < courses.length; i++) {
  //   console.log(`(${i + 1}.) ${courses[i]}`);
}

// Task 2: print it backwards in these formats:
// (6.) the last course all the way up
for (let i = courses.length; i > 0; i--) {
  console.log(`(${i}.) ${courses[i - 1]}`);
}
