// function GetData() {

//     return new Promise(function (resolve, reject) {
//         resolve(true);
//     })
// }

// async function GetData() {
//     return true;
// }

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// const p = new Promise((resolve, reject) => {
//     resolve('Promise is resolved');
// });

// async function GetData() {
//     return p;
// }

// let Data = GetData()
// Data.then(function (result) {
//     console.log(result);

// })
// p.then(function (result_2) {
//     console.log(result_2);

// });

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// async and await are use to control promises.

// await can only be used inside an async function.You will always write this await keyword infront of a promise because it is use to resolve the promise .

// const promise_1 = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//         resolve('Promise-1 Resolved');
//     }, 10000);

// });

// const promise_2 = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//         resolve('Promise-2 Resolved');
//     }, 5000);

// });

// async function PromiseHandlers() {
//     console.log('Start');

//     const value_1 = await promise_1;
//     console.log(value_1);

//     const value_2 = await promise_2;
//     console.log(value_2);

// }
// PromiseHandlers();

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// const API_URL = "https://api.github.com/users/farazazeem-6";

// async function GitApi() {
//     try {
//         let value = await fetch(API_URL);

//         let jsonValue = await value.json();
//         console.log(jsonValue);
//     } catch (error) {
//         console.log(error);

//     }

// }
// GitApi();

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// // Simulate ordering pizza
// function orderPizza() {
//     return new Promise((resolve, reject) => {
//         console.log("📞 Calling pizza shop...");
//         console.log("👨‍🍳 Pizza is being prepared...");

//         setTimeout(() => {
//             const pizzaReady = false; // change to false to simulate failure

//             if (pizzaReady) {
//                 resolve("🍕 Pizza delivered!");
//             } else {
//                 reject("❌ Pizza shop burned down!");
//             }
//         }, 10000); // 10 seconds delay
//     });
// }

// // Simulate watching TV
// function watchTV() {
//     let count = 1;
//     const intervalId = setInterval(() => {
//         console.log(`📺 Watching TV show episode ${count}...`);
//         count++;
//     }, 2000); // Watching TV every 2 seconds

//     return intervalId; // So we can stop it later
// }

// // Main function to simulate evening routine
// async function eveningRoutine() {
//     console.log("😋 Feeling hungry...");
//     console.log("📞 Ordering pizza...");

//     const tv = watchTV(); // Start watching TV

//     try {
//         const pizza = await orderPizza(); // Wait for pizza
//         clearInterval(tv); // Stop TV once pizza arrives
//         console.log("🚪 Doorbell rings...");
//         console.log("✅", pizza);
//         console.log("😋 Eating pizza and enjoying dinner.");
//     } catch (error) {
//         clearInterval(tv); // Stop TV even if error
//         console.log("💥 Something went wrong:", error);
//         console.log("😢 Skipping dinner tonight...");
//     }
// }

// // Start the evening routine
// eveningRoutine();

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// Function that returns a Promise to ring alarm after given seconds
// function setAlarm(seconds) {
//     return new Promise((resolve) => {
//         console.log(`⏰ Alarm set for ${seconds} seconds from now...`);

//         setTimeout(() => {
//             resolve("🔔 Alarm ringing!");
//         }, seconds * 1000);
//     });
// }

// // Async function that handles alarm logic
// async function startAlarm() {
//     console.log("😴 Going to sleep...");

//     const waitInterval = setInterval(() => {
//         console.log("💤 Still sleeping...");
//     }, 1000); // Show message every 1 sec

//     try {
//         const message = await setAlarm(5); // Change time here
//         clearInterval(waitInterval); // Stop sleep messages
//         console.log(message); // Show alarm message
//     } catch (err) {
//         console.log("❌ Something went wrong:", err);
//     }
// }

// // Start the alarm clock simulation
// startAlarm();

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// const Promise_1 = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//         resolve('DATA FETCHED SUCCESSFULLY')
//     }, 2000);

// });
// Promise_1.then(function (result) {
//     console.log(result);
// })

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// function squareAfterDelay(num) {
//     return new Promise(function (resolve, reject) {
//         setTimeout(function () {
//             resolve(num * num);
//         }, 1000)
//     })

// }
// squareAfterDelay(4).then(function (result) {
//     console.log(result);

// });

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// function double(num) {
//     return new Promise(function (resolve, reject) {
//         setTimeout(function () {
//             resolve(num + num);
//         }, 1000)

//     });
// };

// double(2)
//     .then(function (result) {
//         console.log(result);
//         return double(result);

//     })
//     .then(function (result) {
//         console.log(result);
//         return double(result);
//     })
//     .then(function (result) {
//         console.log(result);
//         return double(result);
//     })

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// function fetchUser(userId) {
//     return new Promise(function (resolve, reject) {
//         setTimeout(function () {
//             const obj = { id: userId, name: "John Doe" }
//             resolve(obj);
//         }, 2000);
//     });

// };

// fetchUser(2).then(function (result) {
//     console.log(result.name);
//     return result

// }).then(function (result) {
//     console.log(result.id);

// })

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// function checkAge(age) {
//     return new Promise(function (resolve, reject) {
//         if (age >= 18) {
//             resolve('Allowed')
//         }
//         else {
//             reject('Not Allowed')
//         }
//     })
// }
// checkAge(17).then(function (result) {
//     console.log(result);

// }).catch(function (error) {
//     console.error(error);
// })

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// const P1 = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//         resolve(10);
//     }, 1000)

// })
// const P2 = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//         resolve(20);
//     }, 2000)

// })
// const P3 = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//         resolve(30);
//     }, 3000)

// })
// Promise.all([P1, P2, P3]).then(function (result) {
//     console.log(result);

// })

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// User: { id: 1, name: "John Doe" }
// Posts: [ "Post 1", "Post 2", "Post 3" ]

// function fetchUser(userId) {
//     return new Promise(function (resolve, reject) {
//         if (!userId) {
//             reject("Invalid User ID");
//         } else {
//             const user = { id: userId, name: 'John' };
//             setTimeout(function () {
//                 resolve(user);
//             }, 1500);
//         }
//     });
// }

// function fetchPosts(userId) {
//     return new Promise(function (resolve, reject) {
//         const posts = {
//             1: ["Post 1", "Post 2", "Post 3"],
//             2: ["Another 1", "Another 2"]
//         };
//         setTimeout(() => {
//             resolve(posts[userId] || []);
//         }, 2000);
//     });
// }

// fetchUser(1)
//     .then(function (user) {
//         console.log("User:", user);
//         return fetchPosts(user.id).then(function (posts) {
//             return { user, posts }; // pass both to next .then()
//         });
//     })
//     .then(function (data) {
//         console.log("Posts:", data.posts);
//         // Optional: log everything together
//         console.log(`Name: ${data.user.name}`);
//         console.log(`All Posts: ${data.posts.join(", ")}`);
//     })
//     .catch(function (err) {
//         console.error("Error:", err);
//     });

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// function loginUser(email, password) {
//     return new Promise(function (resolve, reject) {
//         setTimeout(() => {
//             if (email === "john@example.com" && password === "12345") {
//                 resolve({ userId: 101, name: "John" });
//             } else {
//                 reject("Login failed: Invalid email or password");
//             }
//         }, 1000);
//     });
// }

// function fetchCart(userId) {
//     return new Promise(function (resolve, reject) {
//         const userCarts = {
//             101: [
//                 { item: "Laptop", price: 1000 },
//                 { item: "Mouse", price: 50 },
//                 { item: "Keyboard", price: 80 }
//             ]
//         };

//         setTimeout(() => {
//             if (userCarts[userId]) {
//                 resolve(userCarts[userId]);
//             } else {
//                 reject("Cart not found for user ID: " + userId);
//             }
//         }, 1500);
//     });
// }

// function calculateTotal(cartItems) {
//     return new Promise(function (resolve) {
//         setTimeout(() => {
//             const total = cartItems.reduce((sum, item) => sum + item.price, 0);
//             resolve(total);
//         }, 500);
//     });
// }

// // 🔗 Chaining all together
// loginUser("john@example.com", "12345")
//     .then(function (user) {
//         console.log("User logged in:", user.name);
//         return fetchCart(user.userId);
//     })
//     .then(function (cartItems) {
//         console.log("Cart items:", cartItems);
//         return calculateTotal(cartItems);
//     })
//     .then(function (total) {
//         console.log("Total amount:", total);
//     })
//     .catch(function (error) {
//         console.error("Error:", error);
//     });

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// function step1() {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Step 1 done");
//             resolve("data1");
//         }, 1000);
//     });
// }

// function step2(data) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             console.log("Step 2 done with", data);
//             resolve("data2");
//         }, 1000);
//     });
// }

// // 🔗 Chaining
// step1()
//     .then(result1 => {
//         return step2(result1); // <-- returning a promise here
//     })
//     .then(result2 => {
//         console.log("Final result:", result2);
//     });

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// async function GetDate() {
//     return 'Hello'
// }
// GetDate().then((result) => {
//     console.log(result);
// })

// let DataPromise = GetDate()
// DataPromise.then((result) => {
//     console.log(result);

// })

//+++++++++++++++++++++++++++++++++++++++++++++++++++

// ASYNC AWAIT BY SHERYINS WEBSITE

// function KuchDerBaadChalunGa(value) {
//   setTimeout(() => {
//     console.log(value);
//   }, Math.floor(Math.random() * 10) * 1000);
// }

// KuchDerBaadChalunGa(12)



//++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// let flag = false

// let promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         if (flag) {
//             resolve('Flag is True!')
//         }
//         else {
//             reject('Flag is false!')
//         }

//     }, 5000);

// }).then((result) => console.log(result))
//     .catch((result) => console.log(result))


//++++++++++++++++++++++++++++++++++++++++++++++




// let ans = new Promise((resolve, reject) => {
//      resolve('Sab Se Pehly Ghar Py Ao')
// })
// ans.then((result) => {
//     console.log(result)
//     return new Promise((resolve, reject) => {
//         resolve('Gate Kholo Or Gate Lagao')
//     }).then((result) => {
//         console.log(result);
//         return new Promise((resolve, reject) => {
//             reject('Khana Pakao ,Khana Khao')
//         }).then((result) => {
//             console.log(result);
//             return new Promise((resolve, reject) => {
//                 return resolve('Incongito Mode Chalao')
//             }).then((result) => {
//                 console.log(result);
//                 return new Promise((resolve, reject) => {
//                     return resolve('So jao')
//                 }).then((result) => {
//                     console.log(result);

//                 }).catch((result) => {
//                     console.error('Abhi nai soya');
//                 })
//             }).catch((result) => {
//                 console.error('Incongito Mode nai chalaya');
//             })
//         }).catch((result) => {
//             console.error('Khana ni pakaya');
//         })

//     }).catch((result) => {
//         console.error('Gate nai khola geaaaaaaa');
//     })
// }).catch((result) => {
//     console.error('Ghar nai aya');
// })


//++++++++++++++++++++++++++++++++++++++++++++++



// let ans = new Promise((resolve, reject) => {
//     resolve('Sab Se Pehly Ghar Py Ao');
// });

// ans.then((result) => {
//     console.log(result);
//     return new Promise((resolve) => {
//         resolve('Gate Kholo Or Gate Lagao');
//     });
// }).then((result) => {
//     console.log(result);
//     return new Promise((resolve, reject) => {
//         resolve('Khana Pakao, Khana Khao');
//     });
// }).then((result) => {
//     console.log(result);
//     return new Promise((resolve) => {
//         resolve('Incognito Mode Chalao');
//     });
// }).then((result) => {
//     console.log(result);
//     return new Promise((resolve) => {
//         resolve('So jao');
//     });
// }).then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.error('❌ Error:', error);
// });




//++++++++++++++++++++++++++++++++++++++++++++++



// const p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject('P1 REJECTED')
//     }, 7000);
// })
// const p2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject('P2 REJECTED')
//     }, 8000);
// })
// const p3 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject('P3 REJECTED')
//     }, 4000);
// })


// // const result=Promise.all([p1, p2, p3])
// // const result=Promise.allSettled([p1,p2,p3])
// // const result = Promise.race([p1, p2, p3])
// Promise.any([p1, p2, p3])
//     .then((resolve) => console.log(resolve))
//     .catch((reject) => console.error(reject))



//++++++++++++++++++++++++++++++++++++++++++++++



// const p = new Promise((res, rej) => {
//     res('promise resolved')
// })



// function getData() {
//     p.then((result) => console.log(result))
// }
// getData()


// async function getData1() {
//     const res = await p
//     console.log(res);

// }
// getData1()

// function promise() {
//     return new Promise((res, rej) => {
//         res('JavaScript')
//     })
// }

// const promiseData = promise()
// promiseData.then((result) => console.log(result))



// async function promise() {
//     return 'JavaScript'
// }

// const promisedData1 = promise()
// promisedData1.then((res) => console.log(res))




//+++++++++++++++++++++++++++++





// function fetchUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ id: 1, name: "John Doe" }); // fake user
//         }, 2000); // 2-second delay
//     });
// }


// console.log("Start");
// fetchUser().then(user => {
//   console.log("User fetched (using .then):", user);
// });
// console.log("End");


//+++++++++++++++++++++++++++++



// async function getUserData() {
//     console.log("Start");

//     const user = await fetchUser(); // ⏸ wait here for 2 seconds
//     console.log("User fetched (using async/await):", user);

//     console.log("End");
// }

// getUserData();



//+++++++++++++++++++++++++++++



// fetch("https://dummyjson.com/users/1")
//   .then(res => res.json())
//   .then(user => {
//     console.log("User fetched:", user.firstName);

//     // Step 2: Get flights based on user's country
//     return fetch(`https://dummyjson.com/flights/search?country=${user.address.country}`);
//   })
//   .then(res => res.json())
//   .then(flights => {
//     console.log("Flights available:", flights);

//     // Pick the first flight
//     const selectedFlight = flights[0];
//     console.log("Selected Flight:", selectedFlight);

//     // Step 3: Fetch hotels based on destination
//     return fetch(`https://dummyjson.com/hotels?destination=${selectedFlight.destination}`);
//   })
//   .then(res => res.json())
//   .then(hotels => {
//     console.log("Hotels available:", hotels);

//     // Pick a hotel
//     const selectedHotel = hotels[0];
//     console.log("Selected Hotel:", selectedHotel);

//     // Step 4: Confirm booking
//     return fetch("https://dummyjson.com/booking/confirm", {
//       method: "POST",
//       body: JSON.stringify({ flight: selectedHotel, hotel: selectedHotel }),
//       headers: { "Content-Type": "application/json" },
//     });
//   })
//   .then(res => res.json())
//   .then(confirmation => {
//     console.log("Booking confirmed:", confirmation);

//     // Send email notification
//     return fetch("https://dummyjson.com/email/send", {
//       method: "POST",
//       body: JSON.stringify({ bookingId: confirmation.id }),
//       headers: { "Content-Type": "application/json" },
//     });
//   })
//   .then(res => res.json())
//   .then(email => {
//     console.log("Email sent successfully:", email);
//   })
//   .catch(err => {
//     console.error("Something went wrong:", err);
//   });




//+++++++++++++++++++++++++++++



// const bookingFlow = async () => {
//   try {
//     // Step 1: Fetch user
//     const userRes = await fetch("https://dummyjson.com/users/1");
//     const user = await userRes.json();
//     console.log("User fetched:", user.firstName);

//     // Step 2: Fetch flights
//     const flightRes = await fetch(
//       `https://dummyjson.com/flights/search?country=${user.address.country}`
//     );
//     const flights = await flightRes.json();
//     const selectedFlight = flights[0];
//     console.log("Selected Flight:", selectedFlight);

//     // Step 3: Fetch hotels
//     const hotelRes = await fetch(
//       `https://dummyjson.com/hotels?destination=${selectedFlight.destination}`
//     );
//     const hotels = await hotelRes.json();
//     const selectedHotel = hotels[0];
//     console.log("Selected Hotel:", selectedHotel);

//     // Step 4: Confirm booking
//     const bookingRes = await fetch("https://dummyjson.com/booking/confirm", {
//       method: "POST",
//       body: JSON.stringify({ flight: selectedFlight, hotel: selectedHotel }),
//       headers: { "Content-Type": "application/json" },
//     });
//     const booking = await bookingRes.json();
//     console.log("Booking confirmed:", booking);

//     // Step 5: Send email
//     const emailRes = await fetch("https://dummyjson.com/email/send", {
//       method: "POST",
//       body: JSON.stringify({ bookingId: booking.id }),
//       headers: { "Content-Type": "application/json" },
//     });
//     const email = await emailRes.json();
//     console.log("Email sent successfully:", email);

//   } catch (err) {
//     console.error("Something went wrong:", err);
//   }
// };

// bookingFlow();
