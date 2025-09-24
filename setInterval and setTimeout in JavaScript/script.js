// let func = setTimeout((a, b) => {
//     console.log(a, '+', b);

// }, 5000);




// let func_2 = setInterval((a, b) => {
//     console.log('Hello');

// }, 1000);

// setTimeout(() => {

//     clearInterval(func_2)
// }, 3000);


// let a = setInterval(() => {
//     const now = new Date();
//     console.log(now.toLocaleTimeString());
// }, 1000); // Updates time every second


// setTimeout(() => {
//     clearInterval(a);
// }, 10000);




// let Time = +prompt("Enter a number:");

// let timeinterval = setInterval(() => {
//     if (Time < 0) {
//         clearInterval(timeinterval);
//         console.log("Time's up!");

//         // Bonus: Show message after 2 seconds
//         setTimeout(() => {
//             console.log("Preparing next action...");
//         }, 2000);
//     } else {
//         console.log(Time);
//         Time--;
//     }
// }, 1000);





/////////////////////////////////////////


// let count = 5;
// let typingcount = 10;
// let SetTimeOutFunction;

// SetTimeOutFunction = setInterval(() => {
//     console.log(`Get ready in ${count}s`);
//     count--;
//     if (count === 0) {
//         clearInterval(SetTimeOutFunction);
//         console.log(`Start Typing....`);

//         let InternalFunction = setInterval(() => {
//             console.log(`Typing...time left: ${typingcount}`);
//             typingcount--;

//             if (typingcount < 0) {
//                 clearInterval(InternalFunction);
//                 console.log("Time's up! Test finished.");

//                 setTimeout(() => {
//                     console.log(`Calculating your result...`);

//                 }, 2000);
//             }

//         }, 1000);

//     }

// }, 1000);


////////////////////////////////////




// let timeLeft = 10;
// let BombDefFunc;

// console.log("The bomb is set to explode in 10 seconds ");

// BombDefFunc = setInterval(() => {
//     console.log(`Bomb will explode in ${timeLeft} seconds...`);
//     timeLeft--;

//     if (timeLeft < 0) {
//         clearInterval(BombDefFunc);
//         console.log(" BOOM! The bomb exploded!");

//         setTimeout(() => {
//             console.log("Mission report uploading...");
//         }, 2000);
//     }
// }, 1000);

// // Prompt user after 5 seconds
// setTimeout(() => {
//     let code = +prompt("Enter defuse code:");
//     if (code === 1234 && timeLeft > 0) {
//         clearInterval(BombDefFunc);
//         console.log(" Bomb defused successfully!");

//         setTimeout(() => {
//             console.log("Mission report uploading...");
//         }, 2000);
//     }
// }, 5000);



/////////////////////////////////////////


// function sum(a = 2, b = 3) {
//     console.log(a + b);

// }

// setTimeout(sum, 5000, 5, 5)



///////////////////////////////////////


let id = setTimeout(() => {
  console.log("Hello!");
}, 5000);

console.log("Timer ID is:", id); // e.g., Timer ID is: 7
