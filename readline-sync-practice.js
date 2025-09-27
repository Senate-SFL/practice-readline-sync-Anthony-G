const readline = require('readline-sync');

/*
1. Use the readline-sync node module to ask users questions and collect their
responses.
2. Prompt the user for their name and greet them.
3. Use readline-sync.question() to ask the user 5 questions that test their
knowledge of Values, Data Types, and Operations.
○ At least one of your questions should prompt the user for a number.
4. Store the user’s answers in variables.
5. Print the value of those answers back to the user.
*/

let userName = readline.question("What is your name?: ").trim().toLowerCase();
let userNameUpdate = userName.charAt(0).toUpperCase() + userName.slice(1);
console.log(`Hello, ${userNameUpdate}!`);
let question1 = readline.question("What keyword is used to declare a variable that has an unchangeable value?: ");
let question2 = readline.question("What are the two keywords for declaring a variable?: ");
let question3 = readline.question("What is the output of console.log(typeOf(greeting)); for let greeting = \"hello\";?: ");
let question4 = readline.question("What is the output of console.log(\"30\" - 5)?: ");
let question5 = readline.question("What is the output of console.log(\"30\" + 5)?: ");
console.log("Your answers: ");
console.log(`1) ${question1}`);
console.log(`2) ${question2}`);
console.log(`3) ${question3}`);
console.log(`4) ${question4}`);
console.log(`5) ${question5}`);
console.log("Answer key: 1) const, 2) let and const, 3) string, 4) 25, 5) 305");