// ❓ So... Why Constructor Functions?

// We need a shortcut to make many similar objects easily and quickly. That’s why constructor functions and the new keyword exist.


// 🧱 Let's Start From the Problem:
// You want to create multiple users with the same structure.

// ✅ Manual Way:

// let user1 = {
//     name: 'Ali',
//     isAdmin: false
// };

// let user2 = {
//     name: 'Sara',
//     isAdmin: false
// };

// 100 more? 😓 too much copy-pasting!


// 🔁 Repeating pattern? => Let’s make a Constructor Function:

// A constructor function is a special kind of function used to create objects with the same structure.

// ✅ Constructor Function Syntax:

// function User(name) {
//     this.name = name;
//     this.isAdmin = false;
// }
// Let’s break this down simply:

// function User(name) – a normal function (name starts with capital by convention)
// this.name = name – this line adds a name property to the new object
// this.isAdmin = false – adds another property to the new object
// this refers to the new object that will be created



// 🧠 The Magic Happens With: new

// let user1 = new User("Ali");
// let user2 = new User("Sara");



// When you use new, JavaScript does these 4 things automatically:

// Creates a new empty object: {}
// Sets this inside the function to that new object //this={}
// Runs your constructor code
// Returns the new object





// 🧪 Example With Explanation

// function User(name) {
//   this.name = name;
//   this.isAdmin = false;
// }

// let user1 = new User("Ali");
// let user2 = new User("Sara");

// console.log(user1.name);      // Ali
// console.log(user2.name);      // Sara
// console.log(user1.isAdmin);   // false
// Now you can create as many users as you want with just one function.






// 🔍 How Is It Different from a Normal Function?

// Let’s compare:

// 🔸 Normal Function:

// function sayHi(name) {
//     return "Hi " + name;
// }

// console.log(sayHi("Ali"));  // Hi Ali
// This just returns a string.
// It does not create a new object.

// 🔸 Constructor Function with new:

// function User(name) {
//     this.name = name;
// }

// let user = new User("Ali");
// console.log(user);  // { name: "Ali" }

// It creates and returns an object.
// You don’t write return, it happens automatically.


///////////////////////////////////////////////////




// function User(name) {
//     this.name = name;
//     this.isAdmin = false;
//     this.school = 'DPS';

// }

// let user = new User("Jack");
// let user_1 = new User('Alice')
// let user_2 = new User('Ann')
// // let user = User('Jack')
// console.log(user);
// console.log(user_1);
// console.log(user_2);


// // console.log(user.name); // Jack
// // console.log(user.isAdmin); // false


//////////////////////////////////////////////////

// function Product(name, price) {
//     this.name = name;
//     this.price = price
// }


// let product1 = new Product("Shampoo", 299);
// let product2 = new Product("Toothpaste", 120);

// console.log(product1);
// console.log(product2);

// console.log(product1.name);   // "Shampoo"
// console.log(product2.price);  // 120




// 🤔 Why Use this Inside the Constructor?

// Because this refers to the new object that will be created.

// function Car(brand) {
//   this.brand = brand;   // sets the brand on the new object
// }
// let c1 = new Car("Toyota");

// console.log(c1.brand);  // Toyota

//////////////////////////////////////////////////



// function Student(name, grade, rollNo) {
//     this.name = name;
//     this.grade = grade;
//     this.rollNo = rollNo;

//     this.introduce = function () {
//         console.log(`Hi, I'm ${this.name}, my roll number is ${this.rollNo}, and I got grade ${this.grade}.`);
//     }
// }

// let s1 = new Student("Areeba", "A+", 15);
// s1.introduce();  // Hi, I'm Areeba, my roll number is 15, and I got grade A+.



////////////////////////////////////////////////////////


// function Book(title, author, pages) {
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.summary = function () {
//         console.log(`The book ${this.title} by ${this.author} has ${this.pages} page.`);

//     }
// }

// let Book1 = new Book('OOP', 'Charlie', '120');
// let Book2 = new Book('AI', 'John', '200');
// console.log(Book1);
// Book1.summary();
// console.log(Book2);
// Book2.summary();




////////////////////////////////////////////////////////



// function BankAccount(name, balance) {
//     this.name = name;
//     this.balance = balance;

//     this.deposit = function (dept) {
//         this.balance = this.balance + dept;  // OR: this.paisa += dept;
//     }

//     this.checkBalance = function () {
//         console.log(`Current balance of ${this.name} is: ${this.balance}`);
//     }
// }

// let Account_1 = new BankAccount('FARAZ', 1000);
// console.log(Account_1);  // Show initial account

// Account_1.deposit(500);      // Add 500
// Account_1.checkBalance();    // Should print 1500




/////////////////////////////////////////////////////////



// function Temperature(temp) {
//     this.temp = temp;

//     this.toFahrenheit = function () {
//         let fahrenheit = (this.temp * 9 / 5) + 32;
//         console.log(`Fahrenheit: ${fahrenheit}`);
//         // return fahrenheit;
//     }

//     this.toKelvin = function () {
//         let kelvin = this.temp + 273.15;
//         console.log(`Kelvin: ${kelvin}`);
//         // return kelvin;
//     }
// }

// let Temperature_1 = new Temperature(37);
// console.log(`Original in Celsius: ${Temperature_1.temp}`);
// Temperature_1.toFahrenheit();  // Output: 98.6
// Temperature_1.toKelvin();      // Output: 310.15




///////////////////////////////////////





// function Movie(title, rating, releaseYear) {
//     this.title = title;
//     this.rating = rating;
//     this.releaseYear = releaseYear;
//     this.isHit = function () {
//         return this.rating >= 8 && this.releaseYear > 2015

//     }
// }

// let Marvel = new Movie('Avengers', 9.5, 2018);
// console.log(Marvel);
// Marvel.isHit();
// let DC = new Movie('SuperMan', 7, 2014);
// console.log(DC);
// DC.isHit();


// if (Marvel.isHit()) {
//     console.log(`${Marvel.title} is a hit movie`);

// }
// else {
//     console.log(`${Marvel.title} is flop movie`);

// }



////////////////////////////////////////////////////


function Student(name, marks) {
    this.name = name;
    this.marks = marks;
    this.updateMarks = function (newmarks) {
        this.marks += newmarks
        console.log(this.marks);

    }
    this.grade = function () {
        if (this.marks >= 90) {
            console.log('A');

        }
        else if (this.marks >= 75 && this.marks <= 89) {
            console.log('B');

        }
        else if (this.marks >= 60 && this.marks <= 74) {
            console.log('C');

        }
        else {
            console.log('Fail');

        }
    }
}

let Student_1 = new Student('rehan', 60);
console.log(Student_1);

Student_1.grade();
Student_1.updateMarks(20);
Student_1.grade();
