// Functions:


// Quite often we need to perform a similar action in many places of the script.
// For example, we need to show a nice-looking message when a visitor logs in, logs out and maybe somewhere else.
// Functions are the main “building blocks” of the program. They allow the code to be called many times without repetition.
// We’ve already seen examples of built-in functions, like alert(message), prompt(message, default) and confirm(question). But we can create functions of our own as well.


// Function Declaration:


// To create a function we can use a function declaration.
// It looks like this:

// function showMessage() {
//   alert( 'Hello everyone!' );
// }
// The function keyword goes first, then goes the name of the function, then a list of parameters between the parentheses (comma-separated, empty in the example above,we’ll see examples later) and finally the code of the function, also named “the function body”, between curly braces.

///////////////////////////////////////


// Local variables:

// A variable declared inside a function is only visible inside that function.
// For example:

// function showMessage() {
//   let message = "Hello, I'm JavaScript!"; // local variable

//   alert( message );
// }
// showMessage(); // Hello, I'm JavaScript!

// alert( message ); // <-- Error! The variable is local to the function.


/////////////////////////////////////////


// Outer variables:


// A function can access an outer variable as well, for example:

// let userName = 'John';
// function showMessage() {
//   let message = 'Hello, ' + userName;
//   alert(message);
// }
//showMessage(); // Hello, John


// The function has full access to the outer variable. It can modify it as well.

// For instance:

// let userName = 'John';
// function showMessage() {
//   userName = "Bob"; // (1) changed the outer variable

//   let message = 'Hello, ' + userName;
//   alert(message);
// }

//alert( userName ); // John before the function call

//showMessage();//Hello Bob

//alert( userName ); // Bob, the value was modified by the function.


// The outer variable is only used if there’s no local one.
// If a same-named variable is declared inside the function then it shadows the outer one. For instance, in the code below the function uses the local userName. The outer one is ignored:

// let userName = 'John';

// function showMessage() {
//   let userName = "Bob"; // declare a local variable

//   let message = 'Hello, ' + userName; // Bob
//   alert(message);
// }

// the function will create and use its own userName
//showMessage(); // answer=Hello Bob

//alert( userName ); // answer=John, unchanged, the function did not access the outer variable.




////////////////////////////////////////////////

// Parameters:


// We can pass arbitrary data to functions using parameters.
// In the example below, the function has two parameters: from and text.

// function showMessage(from, text) { // parameters: from, text
//     alert(from + ': ' + text);
// }

// showMessage('Ann', 'Hello!'); // Ann: Hello! (*)
// showMessage('Ann', "What's up?"); // Ann: What's up? (**)



///////////////////////////////////

// Another example of parameter:

// function greet(name) {
//     console.log("Hello, " + name);
// }

// greet("Ali");  // Output: Hello, Ali
// greet("Sara"); // Output: Hello, Sara

//   Here, "Ali" and "Sara" are arbitrary data because we pass different names to the function when calling it. The function works with any name! Easy, right?


// Here’s one more example: we have a variable from and pass it to the function. Please note: the function changes from, but the change is not seen outside, because a function always gets a copy of the value:

// function showMessage(from, text) {

//   from = '*' + from + '*'; // make "from" look nicer

//   alert( from + ': ' + text );
// }

// let from = "Ann";

// showMessage(from, "Hello"); // *Ann*: Hello

// the value of "from" is the same, the function modified a local copy
//alert( from ); // Ann

// so it's mean that the function always modify the copy of the data...like when we make a variable 'from' and gave it the value 'Ann' than we run the function so now the function will modify the copy value of 'from' which is * from * ,so now it become *Ann* when we run the function


//////////////////////////////////////////////////



// Default values:

// If a function is called, but an argument is not provided, then the corresponding value becomes undefined.
// For instance, the aforementioned function showMessage(from, text) can be called with a single argument:
// showMessage("Ann");
// That’s not an error. Such a call would output "*Ann*: undefined". As the value for text isn’t passed, it becomes undefined.
// We can specify the so-called “default” (to use if omitted) value for a parameter in the function declaration, using =:

// function showMessage(from, text = "no text given") {
//     console.log(from + ": " + text);;
// }

//showMessage("Ann"); // result='Ann: no text given'
// Now if the text parameter is not passed, it will get the value "no text given".

// Now if the text parameter is not passed, it will get the value "no text given".
// The default value also jumps in if the parameter exists, but strictly equals undefined, like this:It means that no doubt that it will take the default parameter value that we gave in function parameter but it will still remain strictly undefined.

//showMessage("Ann", undefined); //  result='Ann: no text given'  here we gave first value 'Ann' and second value undefined but it prints 'Ann' and 'no text given'(the default value that we pass in parameter of function), it means that the default value is still undefined if we check it...



// Here "no text given" is a string, but it can be a more complex expression, which is only evaluated and assigned if the parameter is missing. So, this is also possible:Means that maybe we want to pass a default parameter which is too long or very complex so here we can also pass another function as the default parameter so that if the argument is not given than that default function will act as that argument and whateven value is in that function(that we pass as an default argument) will run....

//function showMessage(from, text = anotherFunction()) {
// anotherFunction() only executed if no text given
// its result becomes the value of text
// }

// A simple example if the user don't gave the argument but we have passed a default function as a parameter:

// function greet(name = defaultGreeting()) {
//     console.log("Hello, " + name);
// }

// function defaultGreeting() {
//     return "Guest";
// }

// greet("Ali");   // Output: Hello, Ali
// greet();        // Output: Hello, Guest (default function used)


//  as you can see there we pass a function as a default parameter of name so when the user gave the argument 'Ali' than it print hello Ali but in second line when the user don't pass an argument than it uses the default parameter value which is a function and that function return a value 'Guest',so now Hello,Guest will print out....




// Modern JavaScript engines support the nullish coalescing operator ??, it’s better when most falsy values, such as 0, should be considered “normal”:

function showCount(count) {
    // if count is undefined or null, show "unknown"
    console.log(count ?? 'unknown');

}

showCount(0); // 0
showCount(null); // unknown
showCount(); // unknown



/////////////////////////////////////////



// Returning a value:


// A function can return a value back into the calling code as the result.
// The simplest example would be a function that sums two values:

// function sum(a, b) {
//     return a + b;
// }

// let result = sum(1, 2);
// alert(result); // 3

// The directive return can be in any place of the function. When the execution reaches it, the function stops, and the value is returned to the calling code (assigned to result above).



// There may be many occurrences of return in a single function. For instance:

// function checkAge(age) {
//     if (age >= 18) {
//         return true;
//     } else {
//         return confirm('Do you have permission from your parents?');
//     }
// }

// let age = prompt('How old are you?', 18);

// if (checkAge(age)) {
//     console.log('Access granted');

// } else {
//     console.log('Access denied');
// }


/////////////////////////////////////////////////

// So how this function will work..?

// Suppose we gave the value of n=10 so now the showPrimes() function will start and in this function there is a for loop which start from 2 to 2<n means that it will run until 2<9 not 10 because here we make the condition of i<n not i<=10 . After this it enters in if condition where another function isPrime(i) is called so now the as the value of i is 2 so isPrime(2) is the condition.Now this isPrime(2) function will run which is checking is it prime number or not so in this isPrime() function there is again a for loop which start from i=2 and goes to i<n so as in this iteration the value of n is 2(because in upper function there is isPrime(i) so as the value of i is 2 so it becomes isPrime(2)), so it will check the condtion which is now 2<2 which is not true so it will jump to the last line which is return true so now true is returned to isPrime(i) so as there we use ! which makes !isPrime(i) so this value become false and as we make the if condition that if isPrime(i) is false than continue (continue means skip the other and jump to the start of the loop) so as the if condition is false so it will not run the continue and go down where we alert(i) means that number (which is prime)...so as son this function will run.In next iteration the value of i is 3 so now isPrime(i) is isPrime(3) so it again go to isPrime(n) function where now n=3(because i is 3),so it will again check the condition of the prime number.If it is prime number than it will return true (return true because we have ask him to return true it is is prime number) ,and this true will goes to the first function showPrimes() and here the if condition will again check so as it return true so !isPrime() make it false so as now the isPrime() is false so its if condition will not run .So now the alert will run and show (3) because this time again the if conditon is not runned so the alert is run which show the alert of a prime number(3).This is how this program is running.....




// function showPrimes(n) {

//     for (let i = 2; i < n; i++) {
//         if (!isPrime(i)) continue;

//         alert(i);  // a prime
//     }
// }

// function isPrime(n) {
//     for (let i = 2; i < n; i++) {
//         if (n % i == 0) return false;
//     }
//     return true;
// }



///////////////////////////////////////////////


// Arrow function in JavaScript:

// Arrow functions, the basics:
// There’s another very simple and concise syntax for creating functions, that’s often better than Function Expressions.
// It’s called “arrow functions”, because it looks like this:

let func = (arg1, arg2,argN) => expression;

// This creates a function func that accepts arguments arg1.....argN, then evaluates the expression on the right side with their use and returns its result.
// In other words, it’s the shorter version of:

let func = function(arg1, arg2,argN) {
  return expression;
};




// Let’s see a concrete example of arrow function:

let sum = (a, b) => a + b; //(keypoint to note is that in arrow function we don't need to type return if there is a single line function,for example in regular function we write return a+b but here if we have not using the braces than we can simply write a + b which will still return the a + b result.If we are have multilines expression in our arrow function than we need to add braces and then we also need to type return keyword for returning something because after curly braces added ,now we are in a body of a function....)

// This arrow function is a shorter form of:

let sum = function(a, b) {
  return a + b;
};


alert( sum(1, 2) ); // 3

// As you can see, (a, b) => a + b means a function that accepts two arguments named a and b. Upon the execution, it evaluates the expression a + b and returns the result.




// If we have only one argument, then parentheses around parameters or round braces can be omitted (ignored), making that even shorter.

// For example:

let double = n => n * 2; //here we have only one parameter so we don't even need to use the round braces and here 'n' is as parameter
// roughly the same as: let double = function(n) { return n * 2 }

alert( double(3) ); // 6


// If there are no arguments, parentheses are empty, but they must be present:mean if we have no parameter than using round braces are compulsory ,otherwise there will be an error...
let sayHi = () => alert("Hello!");
sayHi();




// Arrow functions can be used in the same way as Function Expressions.
// For instance, to dynamically create a function:

let age = prompt("What is your age?", 18);

let welcome = (age < 18) ? //if this condition is true then run
  () => alert('Hello!') : //then run this function ('Hello!'):otherwise
  () => alert("Greetings!"); //run this function...

welcome();
//here we are made a variable and give it a condition using ternary operator '?' which ask that if (age<18) ? than run this function otherwise: this function.



// Multiline arrow functions:
// The arrow functions that we’ve seen so far were very simple. They took arguments from the left of =>, evaluated and returned the right-side expression with them.

// Sometimes we need a more complex function, with multiple expressions and statements. In that case, we can enclose them in curly braces. The major difference is that curly braces require a return within them to return a value (just like a regular function does).

// Like this:

let sum = (a, b) => {  // the curly brace opens a multiline function
  let result = a + b;
  return result; // if we use curly braces, then we need an explicit "return"
};

alert( sum(1, 2) ); // 3
