// Callback Function:

// Callback function is the function which is passed as an argument to another function and will called later inside that function.
// For example in setTimeout and setInterval ,they take a function and run after the given piece of time so the function that is passed is a callback function.



// Higher Order Function:

// Higher Order function is the function which takes the callback function as an argument and call it soon or later.For example:


let radius = [1, 2, 3, 4];



//Area Logic:
// let area = function (arr) {
//     return Math.PI * arr * arr
// }


//Cercumference Logic:
// let circumference = function (arr) {
//     return 2 * Math.PI * arr;
// }


//Diameter Logic: 
// let diameter = function (arr) {
//     return 2 * arr;
// }


function calculate(arr, callback) {
    let output = [];
    for (let i = 0; i < arr.length; i++) {
        output.push(callback(arr[i]));

    }
    return output;
}

console.log(calculate(radius, area));


//So here is a very simple and understandable example to understand the higher order function and callback function.
// here we made a calculate function which takes an array of numbers and a function (it is called the callback function because as we ask that the function which is passed as an argument to another function is called callback function).Here the calculate function is a higher order function because we know that the function which takes a function as an argument is called higher order function.
//This all is called functional programming .We made small parts of our whole function and now they are easy to understand.

// Do you know the map method of array? That makes our work more easy.It is just same as the calculate function.It implement function on every element of the array and return a new array.So we can do the same work using map and can skip this whole calculate function.See the example:


let result = radius.map(area);
console.log(result);

// As you can see that using map the output is exactly same.So the map method or function is also a higher order function because it also take a function as an argument .Here we ran it on radius array and gave it the same 'area()' function,which we early passed in the calculate function.So we can also use map function for functionional programming.
// Functionional programming made our code short , clean and understandale.Because you know that if we don't have this higher order function than we need to made separate separate functions to do different things.See what I am trying to say in this below example that what if we don't use functionional programming:


let radius_2 = [1, 2, 3, 4];


//Separate function which only do the calculation of the area:

function area(arr) {
    let output = [];
    for (let i = 0; i < arr.length; i++) {
        output.push(Math.PI * arr[i] * arr[i])
    }
    return output;
}

let result_2 = area(radius_2);
console.log(result_2);


//Separate function which only do the calculation of the cercumference:

function cercumference(arr) {
    let output = [];
    for (let i = 0; i < arr.length; i++) {
        output.push(2 * Math.PI * arr[i]);
    }
    return output;
}

let result_3 = cercumference(radius_2);
console.log(result_3);


//Separate function which only do the calculation of the diameter:

function diameter(arr) {
    let output = [];

    for (let i = 0; i < arr.length; i++) {
        output.push(2 * arr[i]);
    }
    return output;
}

let result_4 = diameter(radius_2)
console.log(result_4);




//So as you see above,we need to make all functions separate which make our code long and see we are doing too much repeated things.In programming repeatation is not a good thing to do so we can use higher order function which can do the tasks short and more good looking....