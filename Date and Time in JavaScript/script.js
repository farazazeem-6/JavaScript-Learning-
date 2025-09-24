// let NewDate = new Date();


// let NewDate_2 = new Date(2025, 11, 6);

// console.log(NewDate_2.toString());
// console.log(NewDate_2.toLocaleString());
// console.log(NewDate_2.toLocaleDateString());



// console.log(NewDate);
// console.log(NewDate.toDateString());
// console.log(NewDate.toISOString());
// console.log(NewDate.toJSON());
// console.log(NewDate.toLocaleDateString());
// console.log(NewDate.toLocaleString());
// console.log(NewDate.toLocaleTimeString());
// console.log(NewDate.toString());
// console.log(NewDate.toTimeString());
// console.log(NewDate.toUTCString());
// console.log(NewDate.getTimezoneOffset());




// console.log(NewDate.getDate());
// console.log(NewDate.getDay());
// console.log(NewDate.getFullYear());
// console.log(NewDate.getHours());
// console.log(NewDate.getMilliseconds());
// console.log(NewDate.getMinutes());
// console.log(NewDate.getMonth());
// console.log(NewDate.getSeconds());
// console.log(NewDate.getTime());
// console.log(NewDate.getTimezoneOffset());
// console.log(NewDate.getUTCDate());
// console.log(NewDate.getUTCFullYear());
// console.log(NewDate.setDate(1-1-2023));





// let NewDate_2 = new Date(0);
// console.log(NewDate_2);
// let NewDate = new Date();
// console.log(NewDate);

// let NewDate_3=Date.now();
// console.log(NewDate_3);






// let TimeStamp = Date.now()
// console.log(TimeStamp.toString());



// console.log(NewDate_2.getTime());

// let result = NewDate.toLocaleString('default', {
//     // weekday: 'long'
//     weekday: 'short',
//     hour: '2-digit',
//     day: 'numeric'
// });
// console.log(NewDate);
// console.log(result);


// let start = new Date(); // start measuring time



// do the job:

// for (let i = 0; i < 100000; i++) {
//     let doSomething = i * i * i;
// }

// let end = new Date(); // end measuring time

// console.log(`The loop took ${end - start} ms`);








// function diffSubtract(date1, date2) {
//     return date2 - date1;
// }

// function diffGetTime(date1, date2) {
//     return date2.getTime() - date1.getTime();
// }

// function bench(f) {
//     let date1 = new Date(0);
//     let date2 = new Date();

//     let start = Date.now();
//     for (let i = 0; i < 100000; i++) f(date1, date2);
//     return Date.now() - start;
// }

// alert('Time of diffSubtract: ' + bench(diffSubtract) + 'ms');
// alert('Time of diffGetTime: ' + bench(diffGetTime) + 'ms');






// let d1 = new Date(2012, 1, 20, 3, 12);
// alert(d1)




// let NewDate = new Date(2014, 0, 3);
// console.log(NewDate.getDay());
// let weekday = NewDate.toLocaleString('default', {
//     weekday: 'short'
// })

// console.log(weekday);







// function getWeekDay(date) {
//     let days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
//     return days[date.getDay()];

// }

// let NewDate = new Date(2014, 0, 3);
// console.log((getWeekDay(NewDate)));





// function getLocalDay(date) {
//     return date.getDay() ;


// }
// let date = new Date(2012, 0, 3);  // 3 Jan 2012
// alert(getLocalDay(date));       // tuesday, should show 2








