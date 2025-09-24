// class Book {
//     constructor(title, author, isBorrowed) {
//         this.title = title;
//         this.author = author;
//         this.isBorrowed = isBorrowed

//     }

//     borrowBook() {
//         this.isBorrowed = true
//     }

//     returnBook() {
//         this.isBorrowed = false

//     }

//     get status() {
//         if (this.isBorrowed) {
//             console.log('Borrowed');

//         }
//         else {
//             console.log('Not Borrowed');

//         }
//     }
// }

// let Book_1 = new Book('OOP', 'Mr.Chips', false)
// let Book_2 = new Book('Programming', 'Mr.Henry', true)

// // console.log(Book_1);
// // console.log(Book_2);

// Book_1.status
// Book_1.borrowBook()
// Book_1.status

//////////////////////////////////////////

// class Employee {
//     constructor(name, salary) {
//         this.name = name;
//         this.salary = salary;
//     }

//     getDetails() {
//         console.log(`${this.name} have salary of ${this.salary}.`);

//     }
// }

// let Employee_1 = new Employee('Faraz', 50000)
// Employee_1.getDetails()

// class Manager extends Employee {
//     constructor(name, department) {
//         super(name)
//         this.department = department;
//     }

//     getDetails() {
//         console.log(`The Departement of Employee ${this.name} is ${this.department}.`);

//     }
// }

// let Manager_1 = new Manager('Faraz', 'Software Development')
// console.log(Manager_1);
// Manager_1.getDetails()

//////////////////////////////////////////////

// class BankAccount {
//     #balance = 0;

//     deposit(amount) {
//         if (amount > 0) {
//             this.#balance += amount
//         }
//         else {
//             console.log('Error!');

//         }
//     }

//     withdraw(amount) {
//         if (this.#balance > amount) {
//             this.#balance -= amount
//         }
//         else {
//             console.log('Error!');

//         }
//     }

//     get balance() {
//         return this.#balance
//     }
// }

// let Account_1 = new BankAccount()
// Account_1.deposit(5000);
// Account_1.withdraw(2500);

// console.log(Account_1.balance);

///////////////////////////////////////////////

// class User {
//     constructor(username) {
//         this.username = username;
//     }

//     login() {
//         console.log(`${this.username} is logged in...`);
//     }
// }

// class Student extends User {
//     constructor(username, enrolledCourses = []) {
//         super(username);
//         this.enrolledCourses = enrolledCourses;
//     }

//     enroll(courseName) {
//         this.enrolledCourses.push(courseName);
//         console.log(`The student ${this.username} has enrolled in the course ${courseName}.`);
//     }

//     showCourses() {
//         console.log(`${this.username}'s Enrolled Courses: ${this.enrolledCourses.join(", ")}`);
//     }
// }

// class Teacher extends User {
//     constructor(username, coursesTaught = []) {
//         super(username);
//         this.coursesTaught = coursesTaught;
//     }

//     addCourse(courseName) {
//         this.coursesTaught.push(courseName);
//         console.log(`The teacher ${this.username} teaches the course ${courseName}.`);
//     }

//     showCourses() {
//         console.log(`${this.username}'s Taught Courses: ${this.coursesTaught.join(", ")}`);
//     }
// }

// // ✅ Create objects with default empty course lists
// let Student_1 = new Student('Faraz');
// let Teacher_1 = new Teacher('Umair');

// // ✅ Enroll/Add Courses
// Student_1.enroll('Math');
// Student_1.enroll('JavaScript');
// Teacher_1.addCourse('JavaScript');
// Teacher_1.addCourse('Python');

// // ✅ Show courses
// Student_1.showCourses();   // Faraz's Enrolled Courses: Math, JavaScript
// Teacher_1.showCourses();   // Umair's Taught Courses: JavaScript, Python

//////////////////////////////////////////////////

// class Shape {
//     calculateArea() {
//         throw new Error("You must override calculateArea() in subclass");
//     }
// }

// class Rectangle extends Shape {
//     constructor(width, height) {
//         super();
//         this.width = width;
//         this.height = height;
//     }

//     calculateArea() {
//         return this.width * this.height;
//     }
// }

// class Circle extends Shape {
//     constructor(radius) {
//         super();
//         this.radius = radius;
//     }

//     calculateArea() {
//         return Math.PI * this.radius * this.radius;
//     }
// }

// const shapes = [
//     new Rectangle(5, 10),
//     new Circle(7),
//     new Rectangle(3, 4),
//     new Circle(2.5)
// ];

// shapes.forEach((shape, index) => {
//     console.log(`Shape ${index + 1} Area: ${shape.calculateArea().toFixed(2)}`);
// });

//////////////////////////////////////////////////

// // Example 1: Bank Account Class
// class BankAccount {
//     constructor(accountHolder, initialBalance = 0) {
//         this.accountHolder = accountHolder;
//         this.balance = initialBalance;
//         this.transactions = []; // Array to store transaction history
//     }

//     // Method to deposit money
//     deposit(amount) {
//         if (amount > 0) {
//             this.balance += amount;
//             this.transactions.push(`Deposited $${amount}`);
//             console.log(`$${amount} deposited. New balance: $${this.balance}`);
//         } else {
//             console.log("Deposit amount must be positive");
//         }
//     }

//     // Method to withdraw money
//     withdraw(amount) {
//         if (amount > 0 && amount <= this.balance) {
//             this.balance -= amount;
//             this.transactions.push(`Withdrew $${amount}`);
//             console.log(`$${amount} withdrawn. New balance: $${this.balance}`);
//         } else {
//             console.log("Invalid withdrawal amount or insufficient funds");
//         }
//     }

//     // Method to check balance
//     checkBalance() {
//         console.log(`${this.accountHolder}'s balance: $${this.balance}`);
//         return this.balance;
//     }

//     // Method to show transaction history
//     showTransactions() {
//         console.log(`Transaction history for ${this.accountHolder}:`);
//         this.transactions.forEach((transaction, index) => {
//             console.log(`${index + 1}. ${transaction}`);
//         });
//     }
// }

// // Using the BankAccount class
// const myAccount = new BankAccount("John Doe", 1000);
// myAccount.checkBalance(); // John Doe's balance: $1000

// myAccount.deposit(500);   // $500 deposited. New balance: $1500
// myAccount.withdraw(200);  // $200 withdrawn. New balance: $1300
// myAccount.withdraw(2000); // Invalid withdrawal amount or insufficient funds

// myAccount.showTransactions();
// // Transaction history for John Doe:
// // 1. Deposited $500
// // 2. Withdrew $200

//////////////////////////////////////////////////

// Example 2: Student Class

// class Student {
//     constructor(name, studentId, grade = "Not assigned") {
//         this.name = name;
//         this.studentId = studentId;
//         this.grade = grade;
//         this.subjects = [];
//         this.marks = {};
//     }

//     // Add a subject
//     addSubject(subject) {
//         if (!this.subjects.includes(subject)) {
//             this.subjects.push(subject);
//             this.marks[subject] = [];
//             console.log(`${subject} added for ${this.name}`);
//         } else {
//             console.log(`${subject} already exists for ${this.name}`);
//         }
//     }

//     // Add marks for a subject
//     addMark(subject, mark) {
//         if (this.subjects.includes(subject)) {
//             if (mark >= 0 && mark <= 100) {
//                 this.marks[subject].push(mark);
//                 console.log(`Mark ${mark} added for ${subject}`);
//             } else {
//                 console.log("Mark must be between 0 and 100");
//             }
//         } else {
//             console.log(`Subject ${subject} not found. Add it first.`);
//         }
//     }

//     // Calculate average for a subject
//     getSubjectAverage(subject) {
//         if (this.marks[subject] && this.marks[subject].length > 0) {
//             const total = this.marks[subject].reduce((sum, mark) => sum + mark, 0);
//             const average = total / this.marks[subject].length;
//             return Math.round(average * 100) / 100; // Round to 2 decimal places
//         }
//         return 0;
//     }

//     // Get overall average
//     getOverallAverage() {
//         let totalMarks = 0;
//         let totalCount = 0;

//         for (let subject of this.subjects) {
//             const subjectMarks = this.marks[subject];
//             if (subjectMarks.length > 0) {
//                 totalMarks += subjectMarks.reduce((sum, mark) => sum + mark, 0);
//                 totalCount += subjectMarks.length;
//             }
//         }

//         return totalCount > 0 ? Math.round((totalMarks / totalCount) * 100) / 100 : 0;
//     }

//     // Display student info
//     displayInfo() {
//         console.log(`Student: ${this.name} (ID: ${this.studentId})`);
//         console.log(`Grade: ${this.grade}`);
//         console.log(`Subjects: ${this.subjects.join(", ")}`);
//         console.log(`Overall Average: ${this.getOverallAverage()}%`);
//     }
// }

// // Using the Student class
// const student1 = new Student("Emma Watson", "S001", "Grade 10");

// student1.addSubject("Math");
// student1.addSubject("Science");
// student1.addSubject("English");

// student1.addMark("Math", 85);
// student1.addMark("Math", 92);
// student1.addMark("Science", 78);
// student1.addMark("English", 88);

// console.log(`Math Average: ${student1.getSubjectAverage("Math")}%`); // 88.5%

// student1.displayInfo();
// // Student: Emma Watson (ID: S001)
// // Grade: Grade 10
// // Subjects: Math, Science, English
// // Overall Average: 85.75%

///////////////////////////////////////////////////

// Pet class:

// class Pet {
//     constructor(name, species, age) {
//         this.name = name;
//         this.species = species;
//         this.age = age;
//         this.isAdopted = false;
//     }

//     adopt() {
//         this.isAdopted = true;
//     }
// }

// // Adopter class
// class Adopter {
//     constructor(name) {
//         this.name = name;
//         this.adoptedPets = [];
//     }

//     adoptPet(pet) {
//         this.adoptedPets.push(pet);
//         pet.adopt();
//     }
// }

// // Shelter class
// class Shelter {
//     constructor() {
//         this.availablePets = [];
//         this.adopters = [];
//     }

//     addPet(pet) {
//         this.availablePets.push(pet);
//     }

//     registerAdopter(adopter) {
//         this.adopters.push(adopter);
//     }

//     showAvailablePets() {
//         console.log("Available pets:");
//         this.availablePets.forEach(pet => {
//             if (!pet.isAdopted) {
//                 console.log(`${pet.name} the ${pet.species}, age ${pet.age}`);
//             }
//         });
//     }

//     adoptPet(adopterName, petName) {
//         const adopter = this.adopters.find(a => a.name === adopterName);
//         const pet = this.availablePets.find(p => p.name === petName && !p.isAdopted);

//         if (!adopter) {
//             console.log(`Adopter ${adopterName} not found.`);
//             return;
//         }
//         if (!pet) {
//             console.log(`Pet ${petName} not available.`);
//             return;
//         }

//         adopter.adoptPet(pet);
//         console.log(`${adopter.name} has adopted ${pet.name}!`);
//     }
// }

// // --- Testing it out ---

// const shelter = new Shelter();

// const pet1 = new Pet("Coco", "dog", 2);
// const pet2 = new Pet("Milo", "cat", 1);
// const pet3 = new Pet("Bunny", "rabbit", 3);

// shelter.addPet(pet1);
// shelter.addPet(pet2);
// shelter.addPet(pet3);

// const adopter1 = new Adopter("Muhammad");
// shelter.registerAdopter(adopter1);

// shelter.showAvailablePets();

// shelter.adoptPet("Muhammad", "Coco");

// shelter.showAvailablePets();

///////////////////////////////////////

// class car {
//     constructor(brandname) {
//         this.brandname = brandname;

//     }

//     start() {
//         console.log(`${this.brandname} can start`);

//     }
//     stop() {
//         console.log(`${this.brandname} can stop`);

//     }
// }

// let fortuner = new car('Corolla');
// fortuner.start()
// fortuner.stop()

// let honda = new car('Civic')
// honda.start()
// honda.stop()

///////////////////////////////////////////

// let DATA = 'Secret Information';
// class User {
//     constructor(name, email) {
//         this.name = name;
//         this.email = email;
//     }
//     viewData() {
//         console.log(`DATA: ${DATA}`);

//     }
// }
// let Student1 = new User('Faraz', 'farazazeem66@gmail.com');

// Student1.viewData()

// class Admin extends User {
//     constructor(name, email) {
//         super(name, email)
//     }
//     editData() {
//         DATA = 'Updated Data'
//     }
// }

// let admin = new Admin('Dean', 'Dean123@gmail.com');

// admin.editData()
// Student1.viewData()

// class Animal {
//     constructor(name, sound) {
//         this.name = name;
//         this.sound = sound;
//     }

//     bark() {
//         console.log(`${this.name} animal's sound is ${this.sound} `);
//     }

// }
// class Dog extends Animal {

//     constructor(name, sound, legs) {
//         super(name, sound);
//         this.legs = legs;
//     }

//      bark() {
//         console.log(`${this.name} animal's sound is ${this.sound} and have ${this.legs} legs `);
//     }
// }

// let animal = new Animal('cat', 'meow')
// let dog = new Dog('dog', 'bark', 4)

// animal.bark()
// dog.bark()

/////////////////////////////////////////////////////////

// class Employee {
//     constructor(name) {
//         this.name = name;
//     }

//     getDetails() {
//         return `Employee Name: ${this.name}`;
//     }
// }

// class Manager extends Employee {
//     constructor(name, department) {
//         super(name);
//         this.department = department;
//     }

//     getDetails() {
//         // Call the parent method and add more info
//         return `${super.getDetails()}, Department: ${this.department}`;
//     }
// }

// const manager = new Manager("Adeel", "Engineering");
// console.log(manager.getDetails());

/////////////////////////////////////////////

// Old way to create a class.We first make a constructor function.And if we need to add a method in the class then we use prototype.Here is the simple example to understand it.

// function CreatePencil(name, company, color, price) {
//   this.name = name;
//   this.company = company;
//   this.color = color;
//   this.price = price;
// }

// CreatePencil.prototype.showDetail = function () {
//   console.log(
//     `${this.name} (${this.company}) by ${this.color} costs ${this.price}`
//   );
// };

// let Pencil_1 = new CreatePencil("Blue pencil", "Masters", "Blue", 20);

// Pencil_1.showDetail()

//////////////////////////////////////////////////



// ES6 new way to create a class in javascript:

class CreatePencil {
  constructor(name, company, color, price) {
    this.name = name;
    this.company = company;
    this.color = color;
    this.price = price;
  }
  showDetail() {
    `${this.name} (${this.company}) by ${this.color} costs ${this.price}`;
  }
}

let Pencil_2 = new CreatePencil("Red pencil", "Europe", "Red", 40);
Pencil_2.showDetail() //calling the function for pencil 2 object

