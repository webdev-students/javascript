const num1 = 14;
const num2 = 3.4;

// whether it's a whole number or decimal the data types is number

// LOGICAL OPERATORS
// && - AND
// || - OR
const name = 'John';
const age = 17;
const hasID = false;

if (age >= 18 && hasID) {
  console.log(`${name} is perfectly eligible to vote!`);
} else if (hasID) {
  console.log(`
    ${name} has an ID.
    Please confirm if he's up to 18 years of age.`);
} else if (age >= 18) {
  console.log(`
    ${name} is Eligible to vote.
    Please confirm if he has ID.`);
} else {
  console.log(`There seems to be an error. Contact ADMIN.`);
}

// || OR OPERATOR
const isWeekend = false;
const isHoliday = true;
if (isWeekend || isHoliday) {
  console.log('Day off!');
} else {
  console.log('They are both false');
}

// ! - NOT OPERATOR (Inverse)

// TERNARY OPERATOR
// condition ? value_if_true : value_if_false

const gameID = 'Rikugon';
let level = 30;
const status = level >= 18 ? 'Pro' : 'Beginner';
console.log(status);

// Using an IF ELSE Statement
// If the level is greater than or equal to 18 and also less than 28,
//  print in the console Rikugon is a pro
// if less than 18 and greater than 10, print
// Rikugon is an amateur
// if the level is less than or equal to 10 print
// Rikugon is a beginner
// else print in the console that he is a MASTER

if (level >= 18 && level < 28) {
  console.log(`${gameID} is a Pro`);
} else if (level < 18 && level > 10) {
  console.log(`${gameID} is an Amateur`);
} else if (level <= 10) {
  console.log(`${gameID} is a Beginner`);
} else {
  console.log(`${gameID} is a MASTER`);
}

// Check if the level is less than 1
// print in the console
// Rikugon has not ACTIVATED the game
// else print in the console ACTIVATED
level = 0;

const activation =
  level < 1 ? `${gameID} has not ACTIVATED the game` : 'ACTIVATED';

console.log(activation);
