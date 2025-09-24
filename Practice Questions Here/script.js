// 1:

// let UserBirthDate = prompt('Enter your Birthday date:(only the year!)',);
// let CurrentYear = 2025;



// if (UserBirthDate === "") {
//     alert('You have not enter your date of birth(refresh the page and try again!).');
// }
// else if (UserBirthDate === null) {
//     alert('You Cancel!');
// }
// else if (isNaN(UserBirthDate)) {
//     alert('Not valid date!');

// }
// else {
//     alert(`Your Date of Birth is ${CurrentYear-(+UserBirthDate)}!`);
// }


/////////////////////////////////////////////////

// 2:

// let FirstNum = prompt('Enter first Number:');
// let Operator = prompt('Enter the operator(+,-,/,*):');
// let SecondNum = prompt('Enter the second Number:')

// if (
//     FirstNum === null || SecondNum === null || Operator === null || // Checks for null values
//     FirstNum === "" || SecondNum === "" || Operator === "" || // Checks for empty strings
//     isNaN(FirstNum) || isNaN(SecondNum) || !["+", "-", "*", "/"].includes(Operator) // Ensures numbers are valid
// ) {
//     alert("error! or missing something (try again!)");
// }

// else {
//     FirstNum = +FirstNum
//     SecondNum = +SecondNum

//     if (Operator == "+") {
//         alert(`${FirstNum} ${Operator} ${SecondNum} is '${FirstNum + SecondNum}' `)
//     }
//     else if (Operator == "-") {
//         alert(`${FirstNum} ${Operator} ${SecondNum} is '${FirstNum - SecondNum}' `)
//     }
//     else if (Operator == "/") {
//         alert(`${FirstNum} ${Operator} ${SecondNum} is '${FirstNum / SecondNum}' `)
//     }
//     if (Operator == "*") {
//         alert(`${FirstNum} ${Operator} ${SecondNum} is '${FirstNum * SecondNum}' `)
//     }

// }



///////////////////////////////////////////////

// 3:


// let UserData = prompt('Type any input:');
// alert(`Your input is '${UserData}' and it's data type is ` + (typeof (UserData)));

// let LastData = Number(UserData);
// alert(`Your input after changing data type is  '${LastData}' and it's data type after changing it to number  is ` + (typeof (LastData)));



///////////////////////////////////////////////////////

// 4:

// let InputUserName = prompt('Enter your name:');
// let InputUserAge = prompt('Enter your age:');

// if (InputUserName === null || InputUserAge === null || InputUserName === "" || +InputUserAge === "") {
//     alert('Invalid detail or cancel details!Try again:');

// }
// else {
//     let confirmation = confirm('Do you confirm these detail?');
//     if (confirmation) {
//         alert('Welcome! '+ InputUserName + ' and your age is ' + InputUserAge +'.');

//     }
//     else {
//         alert('Access Denied');
//     }

// }


////////////////////////////////////////////

// 5:

// let TotalBill = prompt('Enter the total bill:');
// let TotalPersons = prompt('Enter the persons on which bill divide:');

// if (isNaN(TotalBill) || isNaN(TotalPersons) || TotalBill === "" || TotalPersons === "" || TotalBill === null || TotalPersons === null) {
//     alert('Invalid value or value missing!');

// }
// else {
//     let DivideBill = +TotalBill / +TotalPersons
//     alert(`Per person amount of bill is ${DivideBill}`);
// }



///////////////////////////////////////////

// 6:

// marks = 80;
// let grade = marks >= 90 ? "A" : marks >= 80 ? "B" : marks >= 70 ? "C" : marks >= 60 ? "D" : "Fail"


// console.log(grade);

////////////////////////////////////////////////////


// 7:


// let a = 12, b = 25, c = 7;

// let result = (a > b && a > c) ? "a" :
//     (b > a && b > c) ? "b" :
//         "c";


///////////////////////////////////////


// 8:

// let year = 2024;

// let leapyear = year % 4 === 0
//   ? (year % 100 !== 0 || year % 400 === 0
//     ? "Leap Year"
//     : "Not a Leap Year")
//   : "Not a Leap Year";

// console.log(leapyear);  // Output: Leap Year


////////////////////////////////////////////////


// 9:

// let num = 5;

// let result_3 = num === 0
//   ? "Zero"
//   : num > 0
//     ? (num % 2 === 0 ? "Positive even" : "Positive odd")
//     : (num % 2 === 0 ? "Negative even" : "Negative odd");

// console.log(result_3);



/////////////////////////////////////////////////////

// 10:

// let a = 5;
// let b = 5;
// let c = 8;

// let sides = a === b && a === c ? "Equilateral" : a === b || a === c || b === c ? "Isosceles" : "Scalene";

// console.log(sides);


//////////////////////////////////////////////////

// 11:

// let year = 2024
// let leapyear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? "Leap year" : "Not a leap year"

// console.log(leapyear);

/////////////////////////////////////////////////////

// 12:

// let PersonAge = 30;

// let CheckAge = (PersonAge >= 0 && PersonAge <= 12) ? "Child" : (PersonAge >= 13 && PersonAge <= 19) ? "Teenager" : (PersonAge >= 20 && PersonAge <= 65) ? "Adult" : "Senior";

// console.log(CheckAge);


///////////////////////////////////////


// 13:

// let firstName = "";
// let lastName = "";
// let nickName = "SuperCoder";

// alert( firstName || lastName || nickName || "Anonymous" );


///////////////////////////////////////////////////


// 14:

// let Admin = prompt('Enter your name:');

// if (Admin === null || Admin === "") {
//     alert('Cancelled!');


// }
// else {
//     if (Admin === "Admin") {
//         let password = prompt('Enter the password:');

//         if (password === null || password === "") {
//             alert('Cancelled Password!');

//         }
//         else {
//             if (password === "TheMaster") {
//                 alert('Welcome!');

//             }
//             else {
//                 alert('Wrong Password!');
//             }

//         }


//     }
//     else {
//         alert("I don't know you!");
//     }

// }


///////////////////////////////////////////////



// let num1 = +prompt("Enter the first number:");
// let operator = prompt("Enter an operator (+, -, *, /):");
// let num2 = +prompt("Enter the second number:");

// Check if numbers are valid
// if (isNaN(num1) || isNaN(num2)) {
//     alert(" One of the inputs is not a valid number!");
// } else {
//     // Proceed to switch only if both numbers are valid
//     switch (operator) {
//         case '+':
//             alert(`${num1} + ${num2} = ${num1 + num2}`);
//             break;
//         case '-':
//             alert(`${num1} - ${num2} = ${num1 - num2}`);
//             break;
//         case '*':
//             alert(`${num1} * ${num2} = ${num1 * num2}`);
//             break;
//         case '/':
//             if (num2 === 0) {
//                 alert(" Division by zero is not allowed!");
//             } else {
//                 alert(`${num1} / ${num2} = ${num1 / num2}`);
//             }
//             break;
//         default:
//             alert("Invalid operator!");
//     }
// }


///////////////////////////////////////////


// let days = prompt('Enter the day:');
// if (days === null || days === '') {
//     alert('You Cancelled!');

// }
// else {
//     switch (days) {
//         case 'monday':
//             alert('Today is monday');
//             break;
//         case 'tuesday':
//             alert('Today is tuesday');
//             break;
//         case 'wednesday':
//             alert('Today is wednesday');
//             break;
//         case 'thursday':
//             alert('Today is thursday');
//             break;
//         case 'friday':
//             alert('Today is friday');
//             break;
//         case 'saturday':
//             alert('Weekend: Relax!');
//             break;
//         case 'sunday':
//             alert('Weekend: Relax!');
//             break;

//         default:
//             alert('Invalid day input!');
//             break;
//     }
// }



///////////////////////////////////////

// let n = +prompt('Enter your number:')

// function magicNumbers(n) {
//     for (let i = 2; i < n; i++) {
//         if (!PrimeNumber(i)) {
//             continue;

//         }
//         console.log(i);

//     }
// }
// function PrimeNumber(n) {
//     for (let i = 2; i < n; i++) {
//         if (n % i == 0) {
//             return false;
//         }

//     }
//     return true;
// }
// magicNumbers(7);





//////////////////////////////////////



//here we make an arrow function and arrow function have no name ,it's always anonymous until you store it in a varible.So here we store it in a varibale named 'square' and it is taking one parameter 'n' (if there is only one parameter in our arrow function than there is no need to add roung braces around the parameter,we can ignore it if we want),and after this the function starts which is returning n square mean square of any number....here we also don't need to add curly braces if we have only one line expression or you can say one line of code in body of function,we also don't need to type return keyword if we are not using curly braces.It automatically knows that it have to return the value of n*n here....

// let square = n => n * n
// console.log(square(2));



////////////////////////////////




// let GetAge = +prompt('Enter your age:');
// let TrueFunction = (n) => {

//     alert('Access Granted');
// }
//     ;
// let FalseFunction = (n) => {

//     alert('Access Denied!');

// };

// let CheckAge = (GetAge >= 18) ? TrueFunction : FalseFunction;
// CheckAge(GetAge);



////////////////////////////////////////////////



// let num1 = +prompt("Enter first number");
// let num2 = +prompt("Enter second number");

// let sumfunc = (num1, num2) => {
//     return num1 + num2;
// }

// console.log(sumfunc(num1, num2));
// alert(sumfunc(num1, num2));


////////////////////////////////////////



// let people = [
//     { name: "Ali", age: 17 },
//     { name: "Sara", age: 20 },
//     { name: "Umar", age: 16 },
//     { name: "Aisha", age: 22 }
// ];

// let checkAdults = (people) => {
//     for (let i = 0; i < people.length; i++) {
//         if (people[i].age >= 18) {
//             console.log(`${people[i].name} is adult.\n`);
//         }
//         else {
//             console.log(`${people[i].name} is not adult.`);
//         }

//     }
// }
// checkAdults(people);




///////////////////////////////////////




// function NumberGuessGame() {
//     let RandomNumber = Math.floor(Math.random() * 100) + 1;
//     let TotalCounts = 5;

//     let UserGuess = Number(prompt('Enter your guess (1-100):'));

//     if (isNaN(UserGuess) || UserGuess < 1 || UserGuess > 100) {
//         alert('Invalid number! or Cancelled!');
//           let PlayAgain = confirm('Do you want to play the game again?');
//             if (PlayAgain) {
//                 NumberGuessGame();
//             } else {
//                 alert('Goodbye!');
//             }

//     } else if (UserGuess === RandomNumber) {
//         alert('Congratulations! You guessed it on the first try.');
//         let PlayAgain = confirm('Do you want to play the game again?');
//         if (PlayAgain) {
//             NumberGuessGame();
//         } else {
//             alert('Goodbye!');
//         }

//     } else {
//         while (TotalCounts > 1) {
//             if (UserGuess > RandomNumber) {
//                 alert('Too high! Try a smaller number.');
//             } else {
//                 alert('Too low! Try a greater number.');
//             }

//             UserGuess = Number(prompt(`Guess again: you have ${TotalCounts} tries left!`));
//             TotalCounts--;

//             if (UserGuess === RandomNumber) {
//                 alert(`You guessed the right number: ${RandomNumber}!`);
//                 break;
//             } else if (isNaN(UserGuess) || UserGuess < 1 || UserGuess > 100) {
//                 alert('Invalid number! Please input a number between 1 and 100.');
//             }
//         }

//         if (UserGuess !== RandomNumber) {
//             alert('You lost all your tries! The number was ' + RandomNumber);
//             let PlayAgain = confirm('Do you want to play the game again?');
//             if (PlayAgain) {
//                 NumberGuessGame();
//             } else {
//                 alert('Goodbye!');
//             }
//         }
//     }
// }

// NumberGuessGame();





///////////////////////////////////////////



// let Num_1 = +prompt('Enter first number:');
// let Oper_1 = prompt('Enter operator (+,-,*,/):');
// let Num_2 = +prompt('Enter second number:');

// if (isNaN(Num_1) || isNaN(Num_2) || Oper_1 != '+' && Oper_1 != '-' && Oper_1 != '*' && Oper_1 != '/') {
//     alert('Invalid Number or Operator!');
// }
// else {
//     if (Oper_1 === '+') {
//         alert(`The sum of ${Num_1} and ${Num_2} is ${Num_1 + Num_2}.`)
//     }
//     else if (Oper_1 === '-') {
//         alert(`The subtraction of ${Num_1} and ${Num_2} is ${Num_1 - Num_2}.`)
//     }
//     else if (Oper_1 === '*') {
//         alert(`The multiplication of ${Num_1} and ${Num_2} is ${Num_1 * Num_2}.`)
//     }
//     else {
//         if (Num_2 === 0) {
//             alert('Undefined');
//         }
//         else {
//             alert(`The division of ${Num_1} and ${Num_2} is ${Num_1 / Num_2}`)
//         }
//     }
// }


///////////////////////////////////////////


// let userInput = Number(prompt("Enter a number:"));

// let evenNumbers = [];
// let oddNumbers = [];
// let primeNumbers = [];

// function isPrime(n) {
//     if (n < 2) return false;
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) {
//             return false;
//         }
//     }
//     return true;
// }

// function checkNumbers(n) {
//     for (let i = 1; i <= n; i++) {
//         if (i % 2 === 0) {
//             evenNumbers.push(i);
//         } else {
//             oddNumbers.push(i);
//         }

//         if (isPrime(i)) {
//             primeNumbers.push(i);
//         }
//     }

//     console.log("Even Numbers:", evenNumbers.join(", "));
//     console.log("Odd Numbers:", oddNumbers.join(", "));
//     console.log("Prime Numbers:", primeNumbers.join(", "));
// }

// checkNumbers(userInput);



////////////////////////////////////////////////

// Temperature Converter

// let Temp = Number(prompt('Enter the Degree:'));
// let Scale = prompt('C or F');

// if (Scale === 'C' || Scale === 'c') {
//     alert(`The ${Temp} calcius in feranhite is ${(Temp * 9 / 5) + 32}`);

// }
// else if (Scale === 'F' || Scale === 'f') {
//     alert(`The ${Temp} feranhite in calcius is ${(Temp - 32) * 5 / 9}`);
// }


///////////////////////////////////////////////////////////



// let user = {};
// user.name = 'John';
// user.surname = 'Smith';
// console.log(user);

// user.name = 'Pete';
// console.log(user);

// delete user.name;
// console.log(user);


/////////////////////////////////


// function isEmpty(obj) {
//     for(let key in obj){
//         return false
//     }
//    return true;

// }
// let object={}
// console.log(isEmpty(object));



////////////////////////////////////////////



// let salaries = {
//     John: 100,
//     Ann: 160,
//     Pete: 130
// }
// let TotalSum = 0
// for (let key in salaries) {
//     TotalSum = TotalSum + salaries[key];

// }
// console.log(TotalSum);



////////////////////////////////////////////////



// let student = {
//     Name: 'Faraz',
//     'Roll no': 15,
//     Class: 12,
//     Subjects: ['Math', 'Data Base', 'English'],
//     info: function getSummary() {
//         console.log(`My name is ${this.Name},my roll no is ${this['Roll no']} and I study in ${this.Class} class and my subjects are ${this.Subjects}.`);

//     }
// }

// student.info();




//////////////////////////////////////////



// let products = [
//     {
//         name: 'mouse',
//         price: 200,
//         quantity: 2,
//     },
//     {
//         name: 'keyboard',
//         price: 500,
//         quantity: 5,
//     },
//     {
//         name: 'speaker',
//         price: 1000,
//         quantity: 10,
//     },
//     {
//         name: 'led',
//         price: 10000,
//         quantity: 2,
//     },
//     {
//         name: 'CPU',
//         price: 10000,
//         quantity: 1,
//     }
// ]
// function listproducts(obj) {
//     for (let key in obj) {
//         console.log(`Product Name: ${obj[key].name}`);
//         console.log(`Total Value: ${obj[key].quantity * obj[key].price}`);

//     }
// }
// listproducts(products);




///////////////////////////////////////////////



// let company = {
//     name: 'TacticMinds',
//     Address: {
//         street: 4,
//         zip: 8000,
//         city: 'Lahore',
//     },
//     Departments: {
//         Web: 10,
//         SEO: 15,
//         Marketing: 5,
//     }
// }
// let totalemployee = 0
// for (let key in company.Departments) {
//     console.log(key);
//     totalemployee += company.Departments[key]
// }
// console.log(totalemployee);


///////////////////////////////////////////////



// let company = {
//     name: "TechWorld",
//     address: {
//         street: "123 Main St",
//         city: "Karachi",
//         zip: "75600"
//     },
//     departments: {
//         HR: {
//             name: "Human Resources",
//             employees: 10
//         },
//         IT: {
//             name: "Information Technology",
//             employees: 25
//         },
//         Sales: {
//             name: "Sales Department",
//             employees: 15
//         }
//     }
// };

// // Print department names
// console.log("📋 Department Names:");
// for (let deptKey in company.departments) {
//     let dept = company.departments[deptKey];
//     console.log(dept.name);
// }

// // Count total employees
// let totalEmployees = 0;
// for (let deptKey in company.departments) {
//     totalEmployees += company.departments[deptKey].employees;
// }
// console.log(" Total number of employees:", totalEmployees);




/////////////////////////////////////////////////////////////



// let UserInfo_1 = prompt('Enter your Name:');
// let UserInfo_2 = prompt('Enter your Age:');
// let UserInfo_3 = prompt('Enter your Favourite Color:');

// let InfoObject = {}

// InfoObject.name = UserInfo_1;
// InfoObject.age = UserInfo_2;
// InfoObject.color = UserInfo_3;

// alert(`Hello ${UserInfo_1}, age ${UserInfo_2},who likes ${UserInfo_3} color!`)

// console.log(InfoObject);



/////////////////////////////////////////////






// let person = {
//     name: "Ali",
//     age: 25,
//     address: {
//         city: "Lahore",
//         postalCode: 54000
//     },
//     skills: {
//         frontend: 'HTML',
//         backend: 'Node.js'
//     }
// };


// function analyzePerson(obj) {
//     for (let key in obj) {
//         let value = obj[key];

//         // Only print value if it's NOT an object
//         if (typeof value === 'object' && value !== null) {
//             console.log(`${key} is a nested object.`);

//             // Print nested keys & values
//             for (let nestedkey in value) {
//                 console.log(`${nestedkey}: ${value[nestedkey]}`);
//             }
//         } else {
//             // Primitive values: print key and value directly
//             console.log(`${key}: ${value}`);
//         }
//     }
// }

// analyzePerson(person);






///////////////////////////////////////////




// let company = {
//     name: "TechCorp",
//     department: {
//         name: "Development",
//         teams: {
//             frontend: "Sara",
//             backend: "Zain",
//         }
//     }
// };

// function deepClone(obj) {
//     let clone = {}
//     for (let key in obj) {
//         let value = obj[key];
//         if (typeof (value) === 'object') {
//             clone[key] = deepClone(value);
//         }
//         else {
//             clone[key] = value;
//         }

//     }
//     return clone;

// }


// console.log(company);

// let newcompany = deepClone(company);
// console.log(newcompany);


// newcompany.name = "SuperCorp";
// newcompany.department.teams.frontend = "Ahmed";


// console.log(newcompany);
// console.log(company);




////////////////////////////////////////////////////


// let student = {
//     name: "Aisha",
//     age: 22,
//     contact: {
//         email: "aisha@example.com",
//         phone: "123456789"
//     },
//     education: {
//         degree: "Bachelors",
//         university: {
//             name: "Tech University",
//             location: "Karachi"
//         }
//     }
// };


// function deepClone(obj) {
//     let ClonedStudents = {}
//     for (let key in obj) {
//         let value = obj[key];
//         if (typeof (value) === 'object') {
//             ClonedStudents[key] = deepClone(value)

//         }
//         else {
//             ClonedStudents[key] = value;
//         }

//     }
//     return ClonedStudents;

// }


// let newobject=deepClone(student)
// newobject.name = 'Fatima'
// newobject.education.university.location = 'Lahore'


// console.log(student);
// console.log(newobject);




///////////////////////////////////////////////////////


// let library = {
//     title: "Eloquent JavaScript",
//     author: "Marijn Haverbeke",
//     showInfo: function () {
//         alert(`"${this.title}" by ${this.author}`);
//     }
// };


// let flag = true;
// while (flag) {
//     let userget = prompt('Enter title, author, or showInfo(exit to cancel!):');
//     if (userget === 'exit') {
//         alert('Exit');
//         flag = false;

//     }

//     else if (userget in library) {  // check if key exists
//         if (typeof library[userget] === "function") {
//             library[userget]();    // call the method
//         } else {
//             alert(library[userget]);  // show the value
//         }
//     } else {
//         alert('Invalid key entered!');
//     }


// }



/////////////////////////////////////////////////


// let account = {
//     username: "tech_guru",
//     profile: {
//         name: "Sarah",
//         display: function () {
//             console.log(`${this.username} - ${this.name}`);
//         }
//     }
// };
// account.profile.display() //undefined - Sarah


// //  console.log(account.profile.display.bind(account)());

// let bounddisplay = account.profile.display.bind({
//     username: account.username,
//     name: account.profile.name,
// })
// bounddisplay();





///////////////////////////////////////////////////////////////




// let user = prompt('Enter any string:')

// let cap = (user.at(0).toUpperCase()) + user.slice(1)
// alert(cap)




/////////////////////////////////////




// let str = 'Widget with id';

// alert( str.indexOf('Widget') ); // 0, because 'Widget' is found at the beginning
// alert( str.indexOf('widget') ); // -1, not found, the search is case-sensitive

// alert( str.indexOf("id") ); // 1, "id" is found at the position 1 (..idget with id)



///////////////////////////////////////////


// let input = 'JavaScript';
// let lower = input.toLowerCase()
// let Vowles = 0
// let Consonants = 0

// for (let i = 0; i < lower.length; i++) {
//     if (lower[i] === 'a' || lower[i] === 'e' || lower[i] === 'i' || lower[i] === 'o' || lower[i] === 'u') {
//         Vowles += 1;

//     }
//     else if (lower[i] >= 'a' && lower[i] <= 'z') {
//         Consonants += 1;
//     }
//     // console.log(lower[i]);



// }
// console.log('Vowels:' + Vowles);
// console.log('Consonants:' + Consonants);




/////////////////////////////////////



// REVERSE A STRING: 



// let input = 'farazazeem';
// let len = input.length;
// let rev = ''
// for (let i = len - 1; i >= 0; i--) {
//     rev += input[i]


// }
// console.log(rev);




/////////////////////////////////////////




// function camelize(str) {
//     let newstr = str.split('-')
//     let res = newstr.join('')
//     return res


// }
// let fun = camelize('faraz-azeem');
// console.log(fun == 'farazazeem');




///////////////////////////////////////////////



// function filterRangeInPlace(arr, a, b) {
//     return arr.filter(item => (item >= a && item <= b))

// }
// let arr = [5, 3, 8, 1]
// let result = filterRangeInPlace(arr, 1, 4)
// console.log(result);




//////////////////////////////////////////////////////




// let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item => item.length);
// console.log(lengths); // 5,7,6



// let length_1 = ["Bilbo", "Gandalf", "Nazgul"].filter(items => items.length);
// console.log(length_1); // 5,7,6



///////////////////////////////////////////////


// let arr = [5, 2, 1, -10, 8];


// let fun = arr.sort(function (a, b) {
//     return b - a;

// })
// console.log(fun);



/////////////////////////////////////////


// let arr = ["HTML", "JavaScript", "CSS"];

// function copySorted(arr) {
//     newarr = arr.slice().sort()
//     return newarr;

// }
// let sorted = copySorted(arr);
// console.log(sorted);
// console.log(arr);



///////////////////////////


// let john = { name: "John", age: 25 };
// let pete = { name: "Pete", age: 30 };
// let mary = { name: "Mary", age: 28 };

// let users = [john, pete, mary];

// let names = users.map(item => item.name);
// console.log(names);



///////////////////////////////////////////


// let arr = [1, 2, 2, 3, 4, 4, 5]

// function GetUniqueValue(arr) {
//     let NewArr = [];
//     for (const element of arr) {
//         if (!NewArr.includes(element)) {
//             NewArr.push(element);

//         }

//     }
//     return NewArr;

// }

// let Result = GetUniqueValue(arr);
// console.log(Result);



/////////////////////////////////////////////////////


// function findSecondHighest(arr) {
//     let max = -Infinity;
//     let secondMax = -Infinity;

//     for (let i = 0; i < arr.length; i++) {
//         let current = arr[i];

//         if (current > max) {
//             // Update both max and secondMax
//             secondMax = max;
//             max = current;
//         } else if (current > secondMax && current !== max) {
//             // Only update secondMax
//             secondMax = current;
//         }
//     }

//     return secondMax;
// }

// Example
// let numbers = [10, 5, 8, 20, 12];
// console.log(findSecondHighest(numbers)); // Output: 12



///////////////////////////////////////////////////////



// let input = [1, [2, [3, 4, [5]], 6], 7];
// let flattened = input.flat(Infinity);

// let result = flattened.filter(item => item % 2 !== 0)
// console.log(result);


//////////////////////////////////////////////////


// let arr = [2, 3, 4, 2, 5, 4, 6, 3];

// let result = arr.map((current, next) => {
//     console.log(current);
//     console.log(next);
//     return current;

// })
// console.log(result);



////////////////////////////////////////////



// function findDuplicates(arr) {
//     // Count occurrences using an object
//     const counts = {};
//     arr.forEach(num => counts[num] = (counts[num] || 0) + 1);

//     // Filter unique duplicates
//     return Object.keys(counts)
//         .filter(num => counts[num] > 1)
//         .map(Number);
// }

// const arr = [2, 3, 4, 2, 5, 4, 6, 3];
// console.log(findDuplicates(arr)); // Output: [2, 3, 4]



//////////////////////////////////////////////////


// const words = ["apple", "banana", "apricot", "blueberry", "cherry"];

// let obj = {};

// words.forEach(word => {
//     let first = word[0];
//     if (!obj[first]) {
//         obj[first] = [word];

//     }
//     else {
//         obj[first].push(word);
//     }


// })
// console.log(obj);




/////////////////////////////////////////////


// const numbers = [1, 20, 3, 45, 2, 9, 8, 6];
// let odd = [];
// let even = [];

// let result = numbers.filter(num => {
//     if (num % 2 !== 0) {
//         odd.push(num)

//     }
//     else {
//         even.push(num)
//     }
// })

// odd.sort(function (a, b) {
//     return b - a
// })
// even.sort(function (a, b) {
//     return b - a
// })

// let final = odd.concat(even);
// console.log(final);


///////////////////////////////////////////////////



// let lib = {
//     name: "ABC",
// };

// lib["id"] = 5;
// lib["id"] = 6; // The value is changed because it is String [KEY]!!

// lib[Symbol("id")] = 123;
// lib[Symbol("id")] = 124; //Not changed

// console.log(lib); // { name: "ABC", id: 6, Symbol(id): 123, Symbol(id): 124 }




////////////////////////////////////////////////////////////


// let matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];



// for (let i = 0; i < matrix.length; i++) {
//   for (let j = 0; j < matrix[i].length; j++) {
//     console.log(matrix[i][j]);
//   }
// }



// for (let i = 0; i < matrix.length; i++) {
//   for (let j = 0; j < matrix[i].length; j++) {
//     console.log(`matrix[${i}][${j}] = ${matrix[i][j]}`);
//   }
// }


//////////////////////////////////////



// let data = [5, 3, 5, 8, 3, 9, 1, 8];

// let NewSet = new Set(data);

// let ConvertInArray = Array.from(NewSet);
// console.log("Unique Array:", ConvertInArray);

// let obj = {};
// for (let i = 0; i < ConvertInArray.length; i++) {
//     obj[i] = ConvertInArray[i];
// }

// console.log("Final Object:", obj);



///////////////////////////

