//=======================Q1===================================================================================

// 1. Convert the string "123" to a number and add 7.
// const num = "123";
// console.log(+num + 7);

//=======================Q2===================================================================================

// 2. Check if the given variable is falsy and return "Invalid" if it is.
// const isFalsy = 0;
// if (!Boolean(isFalsy)) {
//   console.log("Invalid");
// } else {
//   console.log("valid");
// }

//=======================Q3===================================================================================

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 == 0) continue;
//   console.log(i);
// }

//=======================Q4===================================================================================

// 4. Create an array of numbers and return only the even numbers using filter method.
// const arr = [1, 2, 3, 4, 5];
// const modifiedArr = arr.filter((i) => {
//   return i % 2 == 0;
// });
// console.log(modifiedArr);

//=======================Q5===================================================================================

// 5. Use the spread operator to merge two arrays, then return the merged array.
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const containerArr = [...arr1, ...arr2];
// console.log(containerArr);

//=======================Q6===================================================================================

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday).
// let day = 6;
// switch (day) {
//   case 1:
//     day = "Sunday";
//     break;
//   case 2:
//     day = "Monday";
//     break;
//   case 3:
//     day = "Tuesday";
//     break;
//   case 4:
//     day = "Wednesday";
//     break;
//   case 5:
//     day = "Thursday";
//     break;
//   case 6:
//     day = "Friday";
//     break;
//   case 7:
//     day = "Saturday";
// }
// console.log(day);

//=======================Q7===================================================================================

// 7. Create an array of strings and return their lengths using map method

// const arr = ["a", "ab", "abc"];
// let modifiedArr = arr.map((item, i) => {
//   return i + 1;
// });
// console.log(modifiedArr);

//=======================Q8===================================================================================
// 8. Write a function that checks if a number is divisible by 3 and 5.

// function checkDivisionProcess(a) {
//   let divideBy3 = a / 3;
//   let divideBy5 = a / 5;
//   if (Number.isInteger(divideBy5) && Number.isInteger(divideBy3)) {
//     console.log("“Divisible by both”");
//   } else if (Number.isInteger(divideBy5)) {
//     console.log("“Divisible by 5”");
//   } else if (Number.isInteger(divideBy3)) {
//     console.log("“Divisible by 3”");
//   } else {
//     console.log("“Divisible by none”");
//   }
// }
// checkDivisionProcess(15);

//=======================Q9===================================================================================

// 9. Write a function using arrow syntax to return the square of a number

// const powerFn = (num) => {
//   return num * num;
// };
// console.log(powerFn(9));

//=======================Q10===================================================================================
// 10.Write a function that destructures an object to extract values and returns a formatted string.

// const person = { name: "John", age: 25 };

// function distructingObject({ name, age }) {
//   return `${name} is ${age} years old`;
// }

// console.log(distructingObject(person));

//=======================Q11===================================================================================

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum.

// function sumutionParams(...theArgs) {
//   let sum = 0;
//   for (let i = 0; i < theArgs.length; i++) {
//     sum += theArgs[i];
//   }
//   console.log(sum);
// }
// sumutionParams(1, 2, 3, 4, 5);

//=======================Q12===================================================================================

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.

// function returnPromise() {
//   return new Promise((resolved) => {
//     setTimeout(() => {
//       resolved();
//     }, 3000);
//   });
// }
// returnPromise().then(() => {
//   console.log("Success");
// });

//=======================Q13===================================================================================

// 13. Write a function to find the largest number in an array.

// function findLargestNum(arr) {
//   console.log(arr.sort().at(-1));
// }
// findLargestNum([1, 3, 7, 2, 4]);

//=======================Q14===================================================================================

// 14. Write a function that takes an object and returns an array containing only its keys.

// let test = { name: "John", age: 30 };
// function getKeys(params) {
//   console.log(Object.getOwnPropertyNames(params));
// }
// getKeys(test);

//=======================Q15===================================================================================

// 15. Write a function that splits a string into an array of words based on spaces.

// const testString = "The quick brown fox";
// function turnStringToArray(params) {
//   console.log(params.split(" "));
// }
// turnStringToArray(testString);
