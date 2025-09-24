alert(4 ** (1 / 2)); // 2 (power of 1/2 is the same as a square root)
alert(8 ** (1 / 3)); // 2 (power of 1/3 is the same as a cubic root)
alert(64 ** (1 / 2));

// This mean the what will be the number that can gave this 4 or 8 number by dividing itself for 2 time and 3 time.Like in first question it means than what can be the number that will multiply two time(because square root is 1/2) itself and gave 4,so the answer is "2" because 2 can multiply itself two time (2*2) and gave 4(that we need to make)...


// In second question it means than what can be the number that will multiply three time(because square root is 1/3) itself and gave 8,so the answer is  again "2" because 2 can multiply itself three time (2*2*2) and gave 8(that we need to make)...

// In third question it means than what can be the number that will multiply 2 time(because square root is 1/2) itself and gave 64,so the answer is "8" because 8 can multiply itself two time (8*8) and gave 64(that we need to make)...


// imp note:Summary:


// Square (²) means multiply the number by itself.

// Square Root (√) means find the number that, when squared, gives the original number.




// Numeric conversion, unary +:
// The plus + exists in two forms: the binary form that we used above and the unary form.

// The unary plus or, in other words, the plus operator + applied to a single value, doesn’t do anything to numbers. But if the operand is not a number, the unary plus converts it into a number.(operand mean the values that are in that operation for example in 5+3 , the 5 and 3 are operands and the + is operator)...
// It actually does the same thing as Number(...), but is shorter.


// For example:

// No effect on numbers
let x = 1;
alert( +x ); // 1

let y = -2;
alert( +y ); // -2

// Converts non-numbers
alert( +true ); // 1
alert( +"" );   // 0



// The need to convert strings to numbers arises very often. For example, if we are getting values from HTML form fields, they are usually strings. What if we want to sum them?

// The binary plus would add them as strings:
// let apples = "2";
// let oranges = "3";

alert( apples + oranges ); // "23", the binary plus concatenates strings.


// If we want to treat them as numbers, we need to convert and then sum them:
// let apples = "2";
// let oranges = "3";

// both values converted to numbers before the binary plus
alert( +apples + +oranges ); // 5

// the longer variant
// alert( Number(apples) + Number(oranges) ); // 5



// Prefix and Postfix counters:

// Prefix:	++x / --x=	First changes the value, then returns it.
// Postfix:	x++ / x--=	First returns the value, then changes it.
// Example:
let f = 5;
let g = ++f;
console.log(f); // 6
console.log(g); // 6



// 1:prefix
let counter = 1;
let a = ++counter; // (*)

alert(a); // 2

// 2:postfix


// ...
let counter_2 = 1;
let b = counter++; // (*)

alert(b); // 2


// ...
let s = 5;
let t = s++;
console.log(s); // 6
console.log(t); // 5





// Nullish coalescing operator '??'

// The nullish coalescing operator is written as two question marks ??.

// As it treats null and undefined similarly, we’ll use a special term here, in this article. For brevity, we’ll say that a value is “defined” when it’s neither null nor undefined.

// The result of a ?? b is:
// if a is defined, then a,
// if a isn’t defined, then b.

//In short this operator is use to get firsr defined value . It is use to check nullish values(undefined and null) in code. For example we have a line code in which we have null ?? 10,so here the answer will be 10 because the first value is null.



// Another example, here we show user if its value isn’t null/undefined, otherwise Anonymous:
// let user;
// alert(user ?? "Anonymous"); // Anonymous (user is undefined)
//here the alert will print Anonymous because first value is nullish


// Here’s another  example with user assigned to a name:
// let user = "John";
// alert(user ?? "Anonymous"); // John (user is not null/undefined)
//here the alert will print first value which is john because the when he start checking from left to right the first value was not a nullish values so it print this....


// point :

// The important difference between them is that:

// || returns the first truthy value.
// ?? returns the first defined value.
// In other words, || doesn’t distinguish between false, 0, an empty string "" and null/undefined. They are all the same – falsy values. If any of these is the first argument of ||, then we’ll get the second argument as the result.



// For example, consider this:
// let height = 0;

// alert(height || 100); // 100
// alert(height ?? 100); // 0

// The height || 100 checks height for being a falsy value, and it’s 0, falsy indeed.
// so the result of || is the second argument, 100.
// The height ?? 100 checks height for being null/undefined, and it’s not,
// so the result is height “as is”, that is 0.
