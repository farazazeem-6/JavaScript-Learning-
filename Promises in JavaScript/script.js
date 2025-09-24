

// function greet(name) {
//     console.log("Hello " + name);
// }

// function process(callback) {
//     console.log("Before greeting");
//     setTimeout(() => {
//         callback("Faraz"); // 👈 Still a callback
//     }, 2000);
//     console.log("After greeting");
// }

// process(greet);




// function greet(name) {
//     console.log("Hello " + name);
// }

// function process(callback) {
//     console.log("Before greeting");
//     callback('Faraz');
//     console.log("After greeting");
// }

// process(greet);





// That is actually my question. That the callback function is now dependent on it's higher order function and now it's upon to higher order function that when it runs,like if we at the first line of higher order call the callback than the callback will run first and then the work of higher order function will done (like even a console),but if the callback is called after the work of higher order function that the callback function will have to wait for it's higher order work to complete even that take some seconds. In short the callback function is dependent on it's higher order function.


// function slowFunction(callback) {
//     // Simulating a slow task
//     let sum = 0;
//     for (let i = 0; i < 1e9; i++) {
//         sum += i;  // Takes time
//     }
//     console.log("Slow function done");

//     // Now calling the callback
//     callback();
// }

// function sayHello() {
//     console.log("Hello from callback!");
// }

// slowFunction(sayHello);




//////////////////////////////////////////////////


// PROMISES IN JAVASCRIPT:

// // Step 1: Creating a Promise
// const orderBook = new Promise(function(resolve, reject) {
//     console.log("You placed the order...");

//     // Simulating delivery delay using setTimeout
//     setTimeout(function() {
//         let bookArrived = true; // Change this to false to simulate error

//         if (bookArrived) {
//             resolve("📘 Your book has arrived!");
//         } else {
//             reject("❌ Delivery failed. Book not delivered.");
//         }
//     }, 2000); // 2 seconds delay
// });

// // Step 2: Handling the result with then/catch
// orderBook
//     .then(function(successMessage) {
//         console.log("Success:", successMessage);
//         console.log("Now start reading the book...");
//     })
//     .catch(function(errorMessage) {
//         console.log("Error:", errorMessage);
//         console.log("Take action: Contact support or reorder.");
//     });





//++++++++++++++++++++++++++++++++++++++++++






// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("✅ Data loaded");
//     }, 2000);
//     // setTimeout(() => {
//     //     reject("❌ Data not loaded");
//     // }, 2000);
// });

// promise.then(result => {
//     console.log("Inside .then:", result);
// });

// promise.catch(result => {
//     console.log('Inside .catch:', result);
// });



// const cart = ['shoes', 'pants', 'kurta'];

// const promise = createOrder(cart);

// promise.then(function(orderId){
//       proceedToPayment(orderId)
// });



/////////////////////////////////////////////////////////


// function getUserName() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const userFound = false;

//             if (userFound) {
//                 resolve("👤 Faraz");
//             } else {
//                 reject("❌ User not found");
//             }
//         }, 2000);
//     });
// }


// getUserName()
//     .then(name => {
//         console.log("Success:", name);
//     })
//     .catch(error => {
//         console.log("Error:", error);
//     });



/////////////////////////////////////////////////





// const GITHUB_API = ' https://api.github.com/users/farazazeem-6';

// const User = fetch(GITHUB_API);

// User.then(function (data) {
//     console.log(data);

// });




/////////////////////////////////////////////////////////



// const cart = ['chair', 'table', 'room'];

// createOrder(cart)
//     .then(function (orderId) {
//         console.log(orderId);
//         return orderId;

//     })
//     .then(function (orderId) {
//         return proceedToPayment(orderId);
//     })
//     .then(function (PaymentInfo) {
//         console.log(PaymentInfo);


//     })
//     .then(function (summary) {
//         return ShowOrderSummary(summary);

//     })
//     .then(function () {

//     })
//     .catch(function (err) {
//         console.log(err.message);

//     })

// function createOrder(cart) {
//     return new Promise(function (resolve, reject) {
//         if (!validateCart(cart)) {
//             const err = new Error('Cart is not valid');
//             reject(err)
//         }

//         const cartId = 12345;
//         if (cartId) {
//             setTimeout(function () {
//                 resolve(cartId);
//             }, 5000)


//         }
//     })
// };

// function validateCart(cart) {
//     return true;
// };


// function proceedToPayment(orderId) {
//     return new Promise(function (resolve, reject) {
//         resolve('Payment Successful!');
//     })
// };
// function ShowOrderSummary(summary) {
//     return new Promise(function (resolve, reject) {
//         resolve('Order 12D have been placed.');
//     })
// };



/////////////////////////////////////////////////////////



// let pr = new Promise(function (res, rej) {
//     setTimeout(() => {
//         let rn = Math.floor(Math.random() * 10)
//         if (rn > 5) {
//             res('Resolve with ' + rn)
//         }
//         else {
//             rej('Reject with ' + rn)
//         }
//     }, 3000);

// })

// pr
//     .then(function (value) {
//         console.log(value);

//     })
//     .catch(function (value) {
//         console.log(value);

//     })




/////////////////////////////////////////////

fetch('https://randomuser.me/api/')
.then((rawData)=>rawData.json())
.then((data)=>{
    console.log(data.results[0]);
    
})



