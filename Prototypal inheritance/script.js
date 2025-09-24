// let animal = {
//     eats: true,
//     name: 'dog',
//     walk() {
//         console.log(`${this.name} walks.`);
//     },
// };



// let rabbit = {
//     jumps: true,
//     name: 'Rabbit',
//     __proto__: animal
// };


// rabbit.walk();



// let animal = {
//     eat: function () {
//         console.log('Animal eat.');
//     },
// }
// let dog = {
//     bark: function () {
//         console.log('Dog Barks');
//     },
//     __proto__: animal,
// };

// dog.eat()
// dog.bark();



////////////////////////////////////////params



// Constructor Function:


// function Vehicle(type) {
//     this.type = type;
// }


// Vehicle.prototype.describe = function () {
//     console.log("This is a " + this.type);
// };


// let car = new Vehicle("Car");
// let bike = new Vehicle("Bike");


// car.describe();
// bike.describe();


//////////////////////////////////////////////



// let grandParent = {
//     sleep: function () {
//         console.log('I can sleep.');
//     }
// }
// let parent = {
//     walk: function () {
//         console.log('I can walk.');
//     },
//     __proto__: grandParent
// }
// let child = {
//     play: function () {
//         console.log('I can play.');
//     },
//     __proto__: parent
// }

// child.sleep()
// child.walk()
// child.play()



//////////////////////////////////////////



// let user = {
//     login: function () {
//         console.log("Logged in as user");
//     }
// }
// let admin = {
//     __proto__: user,
//     login: function () {
//         console.log("Logged in as admin");
//     }
// }

// admin.login()
// user.login()



///////////////////////////////////////////////


// let book = {
//     tille: '',
// }
// console.log(Object.getPrototypeOf(book));
// console.log(book.__proto__ === Object.prototype);
// console.log(Object.getPrototypeOf(book) === Object.prototype);



/////////////////////////////////////////////////////////


// function Animal(name) {
//   this.name = name;
// }

// // Shared method (inherited by all animals)
// Animal.prototype.eat = function () {
//   console.log(this.name + ' is eating');
// };

// const cat = new Animal('Tom');
// cat.eat(); // Output: Tom is eating





////////////////////////////////////




// let grandParent = {
//     sleep() {
//         console.log('I can sleep');

//     },

// }
// let parent = {
//     run() {
//         console.log('I can run');

//     },
//     __proto__: grandParent
// }
// let child = {
//     walk() {
//         console.log('I can walk');

//     },
//     __proto__: parent
// }

// child.sleep();
// child.run();
// child.walk();



///////////////////////////////////////////



// // Step 1: Shape constructor
// function Shape(width, height) {
//     this.width = width;
//     this.height = height;
// }

// // Step 2: Add getArea to prototype
// Shape.prototype.getArea = function () {
//     return this.width * this.height;
// };

// // Step 3: Rectangle constructor that inherits from Shape
// function Rectangle(width, height) {
//     Shape.call(this, width, height); // Inherit properties
// }

// // Step 4: Inherit prototype from Shape
// Rectangle.prototype = Object.create(Shape.prototype);
// Rectangle.prototype.constructor = Rectangle;

// // Step 5: Create an instance and use it
// const rect = new Rectangle(2, 4);
// console.log(rect.getArea()); // Output: 8



/////////////////////////////////////////////////



// let Vehicle = {
//     canMove: true,

//     move: function () {
//         console.log('Moving');

//     },
// }

// const Car = Object.create(Vehicle);

// Car.wheels = 4;

// Car.move();
// console.log(Car.canMove);
// console.log(Car.wheels);




//////////////////////////////////




// function Animal(name) {
//     this.name = name;
// }

// Animal.prototype.speak = function () {
//     console.log(`I am ${this.name}`);
// }

// function Dog(name) {
//     Animal.call(this, name);
// }

// // Inherit prototype from Animal
// Dog.prototype = Object.create(Animal.prototype);
// Dog.prototype.constructor = Dog;

// Dog.prototype.bark = function () {
//     console.log('Woof!');
// }

// const dog = new Dog("Bruno");
// dog.speak(); // ✅ I am Bruno
// dog.bark();  // ✅ Woof!

// const animal = new Animal('Dog');
// animal.speak(); // ✅ I am Dog



///////////////////////////////////////////


// let Book = {
//     title: 'Novel',
//     author: 'Mr.Chips',

//     getDetails: function () {
//         console.log(`Title:${this.title}, Author:${this.author}`);
//     }
// }


// let libraryBook = Object.create(Book)

// libraryBook.getDetails()




//////////////////////////////////////////



// let obj3 = {
//     _marks: 0,

//     get GetValue() {
//         console.log(`Marks: ${this._marks}`);

//     },

//     set SetValue(value) {
//         if (value < 50) {
//             console.log('Invalid Marks');
//             return

//         }
//         else {
//             return this._marks = value
//         }
//     }
// }

// obj3.SetValue = 50;
// obj3.GetValue;



//////////////////////////////////////



// class Animal {
//     constructor(AnimalName) {
//         this.AnimalName = AnimalName;
//     }

//     getDetails() {
//         console.log(`Animal Species Name: ${this.AnimalName}`);

//     }
// }

// class AnimalNames extends Animal {
//     constructor(AnimalName, name) {
//         super(AnimalName);
//         this.name = name;
//     }

//     getDetails() {
//         console.log(`Animal Species Name: ${this.AnimalName} , Animal Name: ${this.name}`);

//     }
// }

// class Sounds extends AnimalNames {
//     constructor(AnimalName, name, sound) {
//         super(AnimalName, name);
//         this.sound = sound;
//     }
//     getDetails() {
//         console.log(`Animal Species Name: ${this.AnimalName} , Animal Name: ${this.name} , Animal Sound: ${this.sound}`);

//     }
// }


// let NewClass = new Animal('Dog')
// NewClass.getDetails()


// let NewClass_2 = new AnimalNames('Dog', 'JACK');
// NewClass_2.getDetails()


// let NewClass_3=new Sounds('Dog','Tommy','Bark')
// NewClass_3.getDetails()





////////////////////////////////////////





// let Obj_4 = {
//     name: 'Faraz',
//     job: 'Web Dev',

//     getDetails: function () {
//         console.log(`Name: ${this.name}  Job Role: ${this.job}.`);

//     }
// };



// let Obj_5 = Object.create(Obj_4);

// // Obj_5.getDetails()

// let Obj_6 = {
//     __proto__: Obj_4
// }
// Obj_6.getDetails()



////////////////////////////////////////////



function Car(make, model) {
  this.make = make;
  this.model = model;
}

Car.prototype.getDetails = function () {
  return `${this.make} ${this.model}`;
};

const myCar = new Car("Toyota", "Corolla");
console.log(myCar.getDetails()); // Toyota Corolla





////////////////////////////////////////


