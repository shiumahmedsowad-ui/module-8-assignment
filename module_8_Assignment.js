// Module 8 Assignment

// Question 1: Array Operations
const fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange");
console.log("After push:", fruits);
fruits.pop();
console.log("After pop:", fruits);

// Question 2: Array Methods
const numbers = [10, 20, 30, 40, 50];
const doubled = numbers.map(num => num * 2);
console.log("Mapped (doubled):", doubled);
const greaterThan25 = numbers.filter(num => num > 25);
console.log("Filtered (>25):", greaterThan25);

// Question 3: Object
const student = { name: "Rahim", age: 22 };
console.log("Object keys:", Object.keys(student));
console.log("Has property 'age'?:", student.hasOwnProperty("age"));

// Question 4: Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log("Merged array:", merged);

// Question 5: Rest Parameter
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log("Sum(10,20,30):", sum(10, 20, 30));

// Question 6: Hoisting
console.log("Hoisting example - a is:", a);
var a = 10;