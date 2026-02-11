
let numbers = [5, 10, 15, 20];
let sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);
let findValue = 15;
let found = numbers.find(num => num === findValue);
console.log("Found value:", found);
let checkValue = 10;
let isAvailable = numbers.includes(checkValue);
console.log("Is value available?", isAvailable);