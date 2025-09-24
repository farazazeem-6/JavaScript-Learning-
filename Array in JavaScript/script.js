// let arr = new Array('faraz', 'rehan')
// console.log(arr);


// let fruits = ["Apple", "Orange", "Plum"];
// console.log(fruits);
// alert(fruits)




// mix of values 
// let arr = ['Apple', { name: 'John' }, true, function () { console.log('hello'); }];

// // get the object at index 1 and then show its name
// console.log(arr[1].name);


// // get the function at index 3 and run it
// arr[3](); // hello




// let fruits = []; // make an array

// fruits[99999] = 5; // assign a property with the index far greater than its length

// fruits.age = 25; // create a property with an arbitrary name
// // console.log(fruits[99999]);

// console.log(fruits.at(99999));
// console.log(fruits[0]);



///////////////////////////////////////////////


// function sumInput() {
//     let TotalSum = []

//     let flag = true;
//     while (flag) {
//         let UserValue = prompt('Enter a valid number:')
//         if (UserValue === '' || UserValue === null || isNaN(UserValue)) {
//             flag = false

//         }
//         else {
//             TotalSum.push(+UserValue)
//         }
//     }
//     let sum = 0;
//     for (const number of TotalSum) {
//         sum += number

//     }
//     return sum;


// }

// alert(sumInput());



/////////////////////////////////////////


// Array methods:


// let arr = ["t", "e", "s", "t"];

// console.log(arr.slice(1, 3)); // e,s (copy from 1 to 3)

// console.log(arr.slice(-2)); // s,t (copy from -2 till the end)



// let arr = [1, 2];

// let arrayLike = {
//     0: "something",
//     1: "else",
//     [Symbol.isConcatSpreadable]: true,
//     length: 2
// };

// console.log(arr.concat(arrayLike)); // 1,2,something,else




///////////////////////////////////////////////////////


// let users = [
//     { id: 1, name: "John" },
//     { id: 2, name: "Pete" },
//     { id: 3, name: "Mary" }
// ];

// // returns array of the first two users
// let someUsers = users.filter(item => item.id < 3);

// console.log(someUsers); // 2




//////////////////////////////////////////////////



// let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item, index, array);
// // console.log(lengths); // 5,7,6


////////////////////////////////////////////////



// let names = 'Bilbo, Gandalf, Nazgul';

// let arr = names.split(', ');
// console.log(arr);


// for (let name of arr) {

//     console.log(`A message to ${name}.`); // A message to Bilbo  (and other names)
// }



////////////////////////////////////////



// let arr = ['Bilbo', 'Gandalf', 'Nazgul'];

// let str = arr.join(';'); // glue the array into a string using ;

// console.log(typeof str); // Bilbo;Gandalf;Nazgul




/////////////////////////////////////////////


// console.log(typeof (Symbol.iterator));

// let user = {
//     name: "Ali",
//     age: 22,
//     country: "Pakistan"
// };

// user[Symbol.iterator] = function () {
//     let values = Object.values(this); // ["Ali", 22, "Pakistan"]
//     let i = 0;

//     return {
//         next: function () {
//             if (i < values.length) {
//                 return { value: values[i++], done: false };
//             } else {
//                 return { done: true };
//             }
//         }
//     };
// };

// for (let val of user) {
//     console.log(val); // Ali, 22, Pakistan
// }




////////////////////////////////////////////




let randint = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

create_random = {
    min: -1,
    max: 90,
    lenght: 100,
};

create_random[Symbol.iterator] = function () {
    return {
        start: 0,
        min: this.min,
        max: this.max,
        lenght: this.lenght,
        next() {
            this.start++;
            return this.start < this.lenght ? { done: false, value: randint(this.min, this.max) } : { done: true };
        }
    };
};

let array = Array.from(create_random);
console.log(array);