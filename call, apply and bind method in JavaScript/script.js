// let obj1 = {
//     name: 'Ali',
//     lastname: 'Raza',
//     age: 22,
// Greet:function () {
//     console.log(`My name is ${this.name} ${this.lastname} and my age is ${this.age}`);

// }

// }
// obj1.Greet(12)

// obj2 = {
//     name: 'Hassan',
//     lastname: 'Ali',
//     age: 25,
// }
// obj1.Greet.call(obj2,10);

// function Greet(classname, subject) {
//     console.log(`My name is ${this.name} ${this.lastname} and my age is ${this.age} and my class is ${classname} and my subject is ${subject}.`);

// }

// Greet.call(obj1, 12,'Math')
// Greet.call(obj2, 9,'Programming')


// Greet.apply(obj1, [10, 'Urdu'])
// Greet.apply(obj2, [16, 'OOP'])





// let student = {
//     name: "Ayesha",
//     getName: function () {
//         console.log(this.name);
//     }
// };

// let getStudentName = student.getName.bind(student);

// getStudentName(); // Output: Ayesha






// let employee1 = {
//     name: "Ahmed",
//     position: "Developer",
//     showDetails: function () {
//         console.log(`${this.name} works as a ${this.position}`);
//     }
// };

// let employee2 = {
//     name: "Sara",
//     position: "Designer"
// };


// employee1.showDetails.call(employee2)






// function introduce(language, experience) {
//   console.log(`I'm ${this.name}, a ${this.role}, coding in ${language} for ${experience} years.`);
// }

// let user = {
//   name: "Zain",
//   role: "Frontend Developer"
// };

// introduce.apply(user,['Java','10+years'])





// let laptop = {
//   brand: "Dell",
//   info: function () {
//     console.log(`This laptop is a ${this.brand}`);
//   }
// };

// let getLaptopInfo = laptop.info.bind(laptop);
// getLaptopInfo()




// let getLaptopInfo = laptop.info.bind(laptop);
// getLaptopInfo()







// let teacher = {
//     fullName: "Miss Hina",
//     subject: "Math",
//     introduce: function (greeting, year) {
//         console.log(`${greeting}! I'm ${this.fullName}, I teach ${this.subject} since ${year}.`);
//     }
// };

// let guestTeacher = {
//     fullName: "Mr. Imran",
//     subject: "Physics"
// };


// teacher.introduce.call(guestTeacher, 'Hello', 2018);
// teacher.introduce.apply(guestTeacher, ['Hi', '2020']);






// function Vehicle(type, wheels) {
//     this.type = type;
//     this.wheels = wheels;
// }

// Vehicle.prototype.describe = function () {
//     console.log(`This is a ${this.type} with ${this.wheels} wheels.`);
// };

// let myBike = {
//     type: "Bike",
//     wheels: 2
// };


// Vehicle.prototype.describe.call(myBike)







// function calculateBill(tax, tip, price) {
//   return price + price * tax + price * tip;
// }

// // Create a partially applied function using bind
// let pakistanBill = calculateBill.bind(null, 0.05, 0.1);

// // Now call it with price only
// let result = pakistanBill(500);

// console.log(`Total bill in Pakistan: Rs ${result}`);


////////////////////////////////////////////




// let obj = {
//     _marks: 0,

//     get GetMarks() {
//         return this._marks;
//     },

//     set SetMarks(value) {
//         if (value > 100 || value < 0) {
//             console.log('Invalid Marks');

//         }
//         else {
//             this._marks = value
//         }
//     }
// }

// obj.SetMarks = 90;
// console.log(obj.GetMarks);




// let NewMap = new Map();
// NewMap.set('Name', 'Faraz');
// // console.log(NewMap.get('Name'))
// NewMap.set('Age', 22)



// for (let keys of NewMap.keys()) {
//     console.log(keys);

// }



let newSet = new Set();

newSet.add('name');
newSet.add(22);

for (const value of newSet.values()) {
    console.log(value);

}