// Homework 1: Student report card
// Task: Make a report card for one student: the total, the average with 1 decimal, a grade letter, and PASS or FAIL.

const name = "Sara";
const math = 78;
const science = 91;
const english = 66;

// write your code here




const total=math + science + english;
const avg=total/3;

let grade;
if(avg>=90)
{
    grade="A";
}else if (avg>=80)
{
    grade="B";
}else if (avg>=70)
{
   grade="C";
}else if (avg>=60)
{
    grade="D";
}else
{
    grade="F";
}

let result;
if(math>=50 && science>=50 && english>=50)
{
    result="PASS";
}else
{
   result=" FAIL";
}

console.log(`Report card ${name}`);
console.log(`Total: ${total} /300`);
console.log(`Average: ${avg.toFixed(1)}`);
console.log(`Grade: ${grade}`);
console.log(`Result: ${result}`);