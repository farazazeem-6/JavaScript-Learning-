// Iterators in JavaScript

// Iterables are just like loops in javascript.In loops we once we have set a condition and run it than we have no control on our loop.Like it will run until the condition but iterators are diffirent.In iterator we have more control on our iteration.For example we have an array and we want to print just the first value of the array or we want than I want to print its first value now and after some more code i want to print other values so such that thing ,iterator are so useful. In other loops we don't have this type of feauture but in iterators we have more control on our iterations codes....Here below is the example to how to use iterator.


// Note: It will return two things,the value and the done which will be true if the value is undefined mean that you are iterating the value of array which is not in that array.For example you have 3 values in an array and now you have print them one by one three time so now if you print the value fourth time than it shows value=undefined and the done status will be true,mean that loop is finished.On simple console.log it will print both things mean value and done but if you want to print only the value or only the done status than you can also do this.

// var x = ['apple', 'banana', 'orange'];

// let y = x[Symbol.iterator]();//iterator is a function so we use () in last to call the function.

// console.log(y.next());

// console.log('Other Code');
// console.log(y.next().done);
// console.log('Some other functions');
// console.log(y.next().value);
// console.log('Last code');
// console.log(y.next());//as there was just three values in the array and we have already iterate all three so now the log value will be undefined...


// Another example:

// let str = 'Yahoo Baba';

// let itr = str[Symbol.iterator]();
// let result = itr.next()
// while (!result.done) {
//     console.log(result.value);
//     result = itr.next();
// }


// Another example:

// let numbers = [100, 200, 300, 400];

// let iter = numbers[Symbol.iterator]();

// let result = iter.next()

// // console.log(result.next().value);

// while (!result.done) {
//     console.log(result.value);
//     result = iter.next()
// }



// function removeDuplicateChars(str) {
//     let result = '';
//     for (let i = 0; i < str.length; i++) {
//         let char = str[i];
//         if (!result.includes(char)) {
//             result += char
//         }
//     }
//     return result
// };

// console.log(removeDuplicateChars('programming'));

////////////////////////////////////////////////////////

// console.log('Start');
// setTimeout(() => console.log('Time'), 0);
// Promise.resolve().then(() => console.log('Promise'));
// console.log('End');


// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout 1");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Promise 1");
// });

// Promise.resolve().then(() => {
//   return new Promise(resolve => {
//     setTimeout(() => {
//       console.log("Inner Timeout task done");
//       resolve();
//     }, 200);
//   });
// }).then(() => {
//   console.log("Promise 2");
// });

// setTimeout(() => {
//   console.log("Timeout 2");
//   Promise.resolve().then(() => {
//     console.log("Promise 3");
//   });
// }, 0);


// console.log("End");






////////////////////////////////////////////////////////


// function blockFor(ms) {
//   const end = Date.now() + ms;
//   while (Date.now() < end) {} // blocks the thread
// }

// console.log("Start");
// setTimeout(() => {
//   console.log("Timeout started");
//   Promise.resolve().then(() => {
//     blockFor(60000); 
//     console.log("Promise inside timeout");
//   });

//   console.log("Timeout ended");
// }, 0);
// setTimeout(() => {
//   console.log("Timeout2 started");
//   Promise.resolve().then(() => {
//     console.log("Promise2 inside timeout");
//   });


//   console.log("Timeout2 ended");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Promise outside timeout");
// });
// console.log("End");

//////////////////////////////////////


console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise 1");
});

setTimeout(() => {
  console.log("Timeout");
}, 0);




// 💥 Misconception:
// We often think:

// new Promise((resolve) => {
//   // This is async!
// });
// But that’s wrong ❌. Only the .then(), .catch()**, .finally() are async.
new Promise((resolve) => {
  const end = Date.now() + 10000;
  while (Date.now() < end) {}
  
  resolve();
}).then(() => {
  console.log("Promise 2");
});

console.log("End");



