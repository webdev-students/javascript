// Task: Create an array called names with 8 names in it
// e.g. John, Chris
// Loop through the array by index and print out each one of them in
// the console in this format (1-) ...

// Task 2: print it backwards in these formats:
// (8-) the last name all the way up

const names = [
  'John',
  'Areal',
  'Smith',
  'Laurel',
  'Johnson',
  'Edie',
  'Chris',
  'Tom',
];

for (let i = 0; i < names.length; i++) {
  //   console.log(`(${i + 1}-) ${names[i]}`);
}

// printing it backwards
for (let i = names.length; i > 0; i--) {
  //   console.log(`(${i}-) ${names[i - 1]}`);
}

// While Loop
// Runs while the condition is true
let count = 1;
while (count <= 4) {
  console.log(`Count: ${count}`);
  count++;
}
