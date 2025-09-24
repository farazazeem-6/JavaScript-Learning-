// function pow(x, n) {
//     let result = 1;

//     // multiply result by x n times in the loop
//     for (let i = 0; i < n; i++) {
//         result = result * x;
//     }

//     return result;
// }

// console.log(pow(2, 3)); // 8


//////////////////////////////////////////

// function pow(x, n) {
//     if (n == 1) {
//         return x;
//     } else {
//         return x * pow(x, n - 1);
//     }
// }

// console.log(pow(2, 3)); // 8
// console.log(pow(3, 4));



///////////////////////////////////////////


// function sumTo(n) {
//     let sum = 0;
//     for (let i = 1; i <= n; i++) {
//         sum += i;
//     }
//     return sum;
// }

// console.log(sumTo(3));






// function sumTo(n) {
//     if (n == 1) return 1;
//     return n + sumTo(n - 1);
// }

// console.log(sumTo(3));



/////////////////////////////////////////


function factorial(num) {
    if (num == 1) {
        return 1;
    }
    else {
        return num * factorial(num - 1);
    }

}
console.log(factorial(5));
