//An important note is that when we convert the data type of prompt to a number than it will never return null in any condition even we click cancel .so that if we are making a program where we have to print something if the user click cancel at the prompt than we should check the value of prompt before changing it (before convertion)...as here below we make a if else program where we use this logic....

console.log(Number(undefined)); // NaN
console.log(Number(null));      // 0
console.log(Number(""));        // 0
console.log(Number("123"));     // 123
console.log(Number("hello"));   // NaN
console.log(Number(true));      // 1
console.log(Number(false));     // 0





const userInput = prompt("Enter a number:");
const num = Number(userInput);

if (userInput === null) { //here we are checking the orignal input not after converstion output so this is right...
    alert("User cancelled the prompt");
} else if (userInput === "" || isNaN(num)) { //here we check if the input is empty string using the first input before convertion and then check that if it is not a number(NaN) with the new input that is convert to number data type so it is right....
    console.log("Not a valid number");
} else {
    console.log("You entered:", num);
}





// EXERCISE:

console.log([] + {});      // ?

// 👉 [] + {}
// Step-by-step:
// [] is an empty array.

// When used in an operation like +, it's converted to a string.

// [] → "" (empty string)

// {} is an object.

// When you try to convert an object to a string, it becomes:
// " [object Object] "

// So:
// [] + {}
// becomes
// "" + "[object Object]" → " [object Object] "

// ✅ Final result:


// "[object Object]"




console.log({} + []);      // ?

// 👉 {} + []
// This one is a JavaScript trap. It’s not what it looks like.

// JavaScript interprets {} as a code block, not as an object, when it's at the beginning of a line.

// Let's analyze:

// {} + []
// JavaScript sees this as:

// {};         // empty block (does nothing)
// +[];        // unary plus operator on an array
// Now, what does +[] do?
// [] is an empty array → "" when converted to string
// +"" → 0 (empty string becomes 0 when converted to a number)

// ✅ Final result:
// 0



// First, understand: What happens when you use +?

// In JavaScript:

// 👉 The + operator:
// If both values are numbers → it adds them

// If one is a string, or can't be a number → it converts both to strings and concatenates them

// 1 + 2           // 3      → numbers → addition
// "1" + 2         // "12"   → string + number → string concatenation
// true + 1        // 2      → true becomes 1 → 1 + 1
// [] + 1          // "1"    → [] becomes "" → "" + "1"



//  Summary: How + works in different situations:
// Expression	Result	Why
// 1 + 2	=3:	Numbers → added
// "1" + 2	="12":	One is string → string concatenation
// true + 1	=2:	true → 1, then addition
// [] + {}	="[object Object]":	[] → "", {} → "[object Object]", then concat
// {} + []	=0:	{} = block, +[] → +"" → 0


// console.log([] + 1);         // "1"
// console.log([] + []);        // ""
// console.log([] + {});        // "[object Object]"
// console.log(false + []);     // "false"





// Very imp note:



// so why ![] check here that is it true or false?

// That’s a great follow-up question — and it touches the core of JavaScript's type coercion and how different operators work.

// You're asking:

// Why does ![] check if it's truthy or falsy, but + [] just turns it into a string?

// Let’s explain why ! checks truthiness, and why + does not, in detail.

// ✅ 1. Why does ![] check for truthy/falsy?
// 🔸 The ! operator is the Logical NOT operator.

// !value
// It is designed to convert any value into a boolean, and then invert it.

// That’s its only job — check truthiness.

// Example:

// !0         // true, because 0 is falsy
// !1         // false, because 1 is truthy
// !""        // true, because empty string is falsy
// !"hello"   // false, because non-empty string is truthy
// ![]        // false, because [] is an object → truthy
// !{}        // false, because {} is an object → truthy
// ✅ So:

// ! always asks: “Is this value truthy or falsy?”

// ✅ 2. Why does + [] not check truthiness/falsiness?
// 🔸 The + operator is used for either:
// String concatenation, or Numeric addition

// It doesn't care about truthy/falsy — it only cares about "how can I convert this to a number or a string?"

// When used with one operand, like +value, it tries to convert the value to a number:


// +""       // 0
// +"123"    // 123
// +true     // 1
// +false    // 0
// +[]       // 0 → because [].toString() is "", and +"" is 0
// +{}       // NaN
// ✅ So:

// + doesn’t check truthiness/falsiness — it says:
// “I want a number (or a string if used in a + b), so I’ll coerce you into it.”

