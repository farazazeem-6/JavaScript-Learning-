// let array = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let result = array.filter((item) => {
//     return item % 2 !== 0
// })
// console.log(result);





// let result_2 = array.reduce((acc, current) => {
//     return acc + current;
// });

// console.log(result_2);


// let result_4 = array.reduce((max, current) => {

//     if (current > max) {
//         max = current;
//     }
//     return max
// })

// console.log(result_4);




//Simple function:
// function FindTheSum(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i]
//     }
//     return sum;
// }

// console.log(FindTheSum(array));


// function FindTheMax(arr) {
//     let max = 0;
//     for (let i = 0; i < array.length; i++) {
//         if (arr[i] > max) {
//             max = arr[i]
//         }
//     }
//     return max;
// }
// console.log(FindTheMax(array));





const Users = [
    { firstname: 'Faraz', lastname: 'Azeem', age: 26 },
    { firstname: 'donald', lastname: 'trump', age: 75 },
    { firstname: 'elon', lastname: 'musk', age: 50 },
    { firstname: 'salman', lastname: 'khan', age: 26 },
]


// let result_5 = Users.map(function (x) {
//     return x.firstname + x.lastname
// })

// console.log(result_5);


// let result_6 = Users.filter(function (y) {
//     let red = y.age > 50;
//     return red;
// });

// console.log(result_6);


let result_7 = Users.reduce(function (acc, current) {

    if (acc[current.age]) {
        acc[current.age] = ++acc[current.age]
    }
    else {
        acc[current.age] = 1
    }
    return acc

}, {})
console.log(result_7);
