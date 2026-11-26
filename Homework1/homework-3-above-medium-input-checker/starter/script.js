// Homework 3: Input checker
// Task: A user types a number from 1 to 100 in a form (a string). Check it step by step and show ONE clear message. If it is OK, also show if it is even or odd.

const input = "42";   // try also: "", "abc", "7.5", "150"

// write your code here

const n=Number(input);

if (input === "") 
{
  console.log("Please write a number");
} else if (Number.isNaN(n)) {
  console.log(`"${input}" is not a number`);
} else if (Number.isInteger(n) === false) {
  console.log("Whole numbers only");
} else if (n < 1 || n > 100) {
  console.log("Between 1 and 100 only");
} else {
  console.log(`OK: ${n}`);
  if (n % 2 === 0) {
    console.log(`${n} is even`);
  } else {
    console.log(`${n} is odd`);
  }
}

