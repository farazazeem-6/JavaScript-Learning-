// function a() {
//     console.log(b);

// }
// let b = 10;
// a();

// for (var i = 0; i < 5; i++) {
//     console.log(i);

// }
// console.log(i);


// console.log(undefined ?? null);

// console.log(0 ?? 1);


// let a = {
//     name: 'faraz',
//     age: 22,
//     class: 10,

// greet: function () {
//     console.log(`${this.name} is ${this.age} years old`);

// }
// }


// let b={}

// Object.assign(b,a)
// console.log(b.name);

// let b = structuredClone(a)
// console.log(b.name);

// let b = { ...a }
// console.log(b.name);



// console.log(a.name);
// console.log(a.age);
// console.log(a.class);
// a.greet()


// function User(name, age) {
//     this.name = name;
//     this.age = age;
// }
// let obj = new User('faraz', 12)
// console.log(obj.name);



// let obj1 = {
//     name: 'rehan',
//     age: 22,
//     class: 12,
//     adress: {
//         city: 'lahore',
//         area: 'sabzazar',
//     }
// }

// // console.log(obj1.adress.city);
// console.log(obj1?.adress?.city);


// let age = 20;

// if (age >= 18) {
//     console.log("You are an adult");
// } else {
//     console.log("You are a minor");
// }

// let age = 20

// console.log(age >= 18 ? "You are an adult" : "You are a minor");




// let score = 85;

// if (score >= 90) {
//     console.log("Grade: A");
// } else if (score >= 80) {
//     console.log("Grade: B");
// } else if (score >= 70) {
//     console.log("Grade: C");
// } else if (score >= 60) {
//     console.log("Grade: D");
// } else {
//     console.log("Grade: F");
// }



// console.log(score >= 90 ? 'Grade A' : score >= 80 ? 'Grade:B' : score >= 70 ? 'Grade C' : score >= 60 ? 'Grade D' : 'Grade F');




// let isLoggedIn = true;
// let isAdmin = true;

// if (isLoggedIn) {
//     if (isAdmin) {
//         console.log("Welcome, Admin!");
//     } else {
//         console.log("Welcome, User!");
//     }
// } else {
//     console.log("Please log in.");
// }


// console.log(isLoggedIn ? isAdmin ? 'Welcome.Admin!' : 'Welcome, User!' : 'Please log in');


// let obj2 = {
//     name: 'Ali',
//     age: 12,
// }

// obj2.class=12
// console.log(obj2);


// console.log(Object.keys(obj2));


// let arr = [1, 2, 3]

// arr.forEach((item) => {
//     console.log(item * item);

// })

// console.log(arr.includes(5));
// console.log(arr.indexOf(6));


// let newarr = arr.map((item) => {
//     return item * 2
// })

// console.log(newarr);


// let value = arr.reduce((acc, item) => {
//     return acc + item
// })

// // console.log(value);


// let newvalue = arr.filter((item) => {
//     return item>1
// })
// console.log(newvalue);


// let newMap = new Map();

// newMap.set('name', 'faraz');

// console.log(newMap.get('name'));

// console.log(newMap);


// let newSet = new Set();

// newSet.add('name')
// console.log(newSet);
// newSet.add(12, 22)
// console.log(newSet);
// newSet.add('name')


// let NewWeakMap = new WeakMap();

// NewWeakMap.set({name:'faraz'},'intro')
// console.log(NewWeakMap);




// let obj1 = {
//     name: 'faraz',
//     age: 22,
//     // greet: function () {
//     //     console.log(`My name is ${this.name} and my age is ${this.age}`);

//     // }
// }

// let obj2 = {
//     name: 'rehan',
//     age: 21,

// }

// function greet(classname) {
//     console.log(`My name is ${this.name}. I am ${this.age} years old. I am in class ${classname}`);

// }
// obj1.greet.call(obj2)

// obj2.greet

// greet.call(obj2,'prep')



// let day = 'friday';

// switch (day) {
//     case 'monday':
//         console.log('Monday');
//         break;
//     case 'tuesday':
//         console.log('Tuesday');
//         break;
//     case 'wednesday':
//         console.log('Wednesday');
//         break;
//     case 'thursday':
//         console.log('Thursday');
//         break;
//     case 'friday':
//         console.log('Friday');
//         break;
//     case 'saturday':
//         console.log('Saturday');
//         break;
//     case 'sunday':
//         console.log('Sunday');
//         break;

//     default:
//         console.log('Incorrect day name');
//         break;
// }


// console.log(4 && 7 && null || undefined ? 'faraz' : 'rehan' ? null : undefined);

// console.log(('' || null && 5) ?? ('hi' && 0) ? 'first' : 'second');


// console.log(((false || 1) && NaN || true) ? 'done' : 'fail');



// console.log((!0 && 'truthy') && (null || 'value') ? 'pass' : 'fail');




// console.log('Start');


// setTimeout(() => {
//     console.log('This is the timeout');

// }, 5000);

// function runForAtLeast10Seconds() {
//     const start = Date.now();
//     let counter = 0;

//     while (Date.now() - start < 10000) {
//         // Do some useless heavy calculations to keep CPU busy
//         counter += Math.sqrt(Math.random() * 1000);
//     }

//     console.log("Done! Took at least 10 seconds.");
//     console.log("Final Counter:", counter);
// }

// runForAtLeast10Seconds();



// console.log('End');





// console.log('Start');


// setTimeout(() => {
//     console.log('This is a Callback function');

// }, 5000);


// console.log('End');

// ``
// let StartDate = new Date().getTime()
// let endDate = StartDate

// while (endDate < StartDate + 10000) {
//     endDate = new Date().getTime()

// }
// console.log('While loop ends');









function greet(name) {
    console.log("Hello, " + name);
}

function processUser(callback) {
    const username = "Faraz";
    callback(username); // this calls the passed function
}

processUser(greet); // greet is passed as a callback
