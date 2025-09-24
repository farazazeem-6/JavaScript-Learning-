// function sumAll(...args) { // args is the name for the array
//     let sum = 0;

//     for (let arg of args) {
//         sum += arg;
//     }

//     return sum;
// }

// console.log(sumAll(1)); // 1
// console.log(sumAll(1, 2)); // 3
// console.log(sumAll(1, 2, 3)); // 6


///////////////////////////////////////////


// function showName(firstName, lastName, ...titles) {
//     console.log(firstName + ' ' + lastName); // Julius Caesar

//     // the rest go into titles array
//     // i.e. titles = ["Consul", "Imperator"]
//     console.log(titles[0]); // Consul
//     console.log(titles[1]); // Imperator
//     console.log(titles.length); // 2
// }

// showName("Julius", "Caesar", "Consul", "Imperator")


///////////////////////////////////////////


// function showName() {
//     console.log(arguments.length);
//     console.log(arguments[0]);
//     console.log(arguments[1]);

// }

// // shows: 2, Julius, Caesar
// showName("Julius", "Caesar");

// // shows: 1, Ilya, undefined (no second argument)
// showName("Ilya");


///////////////////////////////////////////



// function add(a, b, c, ...args) {
//     const restSum = args.reduce((acc, val) => acc + val, 0);
//     return a + b + c + restSum;
// }

// let res = add(2, 4, 5, 6, 7, 6, 5, 4, 3, 3);
// console.log(res); // Output: 45



///////////////////////////////////////////




// function add(...nums) {
//   return nums.reduce((acc, val) => acc + val, 0);
// }

// let res = add(2, 4, 5, 6, 7, 6, 5, 4, 3, 3);
// console.log(res); // 45



///////////////////////////////////////////


let name = ['ali', 'usman', 'noman','umer']


// function names(...args) {
//     console.log(args.toString());
// }


// names(...name)


function names(name1, name2, name3, name4) {

    console.log(name1);
    console.log(name2);
    console.log(name3);
    console.log(name4);
    
}

names(...name)

