// WHAT IS VARIABLES:

// A variable is a “named storage” for data. We can use variables to store goodies, visitors, and other data.
// To create a variable in JavaScript, use the let keyword.
// There are also some other keywords that are uses to declare a variable which we will discuss later.
// Here is a simple example of making variable:

let message_1;   //here  we make a variable with the name 'message' and use let keyword to declare it.
message_1 = 'Hello';   //now we store a string in our variable 'Hello'..

console.log(message_1); //now when we can print this varibale's value in our console which will be 'Hello'...



// To be concise, we can combine the variable declaration and assignment into a single line:

let message_2 = 'Hello'; // define the variable and assign the value
console.log(message_2);


// We can also declare multiple variables in one line:

let user_1 = 'John', age_1 = 25, message_3 = 'Hello';

// That might seem shorter, but we don’t recommend it. For the sake of better readability, please use a single line per variable.

// The multiline variant is a bit longer, but easier to read:

let user_2 = 'John';
let age_2 = 25;
let message_4 = 'Hello';


// We can also declare two variables and copy data from one into the other.

let hello = 'Hello world!';

let message;

// copy 'Hello world' from hello into message
message = hello;

// now two variables hold the same data
//alert(hello); // Hello world!
//alert(message); // Hello world!



// Declaring twice triggers an error:
// A variable should be declared only once.

// A repeated declaration of the same variable is an error:



//let message_6 = "This";




// repeated 'let' leads to an error



//let message_6 = "That"; // SyntaxError: 'message' has already been declared









// Variable naming:
// There are two limitations on variable names in JavaScript:

// The name must contain only letters, digits, or the symbols $ and _.
// The first character must not be a digit.
// Examples of valid names:

// let userName;
// let test123;
// When the name contains multiple words, camelCase is commonly used. That is: words go one after another, each word except first starting with a capital letter: myVeryLongName.

// What’s interesting – the dollar sign '$' and the underscore '_' can also be used in names. They are regular symbols, just like letters, without any special meaning.

// These names are valid:

let $ = 1; // declared a variable with the name "$"
let _ = 2; // and now a variable with the name "_"

console.log($ + _); //3







// Constants:
// To declare a constant (unchanging) variable, use const instead of let:

//const myBirthday = '18.04.1982';

// Variables declared using const are called “constants”. They cannot be reassigned. An attempt to do so would cause an error:

//const myBirthday = '18.04.1982';

//myBirthday = '01.01.2001'; // error, can't reassign the constant!

// When a programmer is sure that a variable will never change, they can declare it with const to guarantee and communicate that fact to everyone.




// EXERCISE QUESTIONS:

// 1:

let admin;
let name;

name='John';

admin=name;
alert(admin);


// 2:

let Earth;

let CurrentVisitor;


// 3:

let MyName='Faraz';
let MyAge=22;

console.log(`I'm ${MyAge} years old.`);


let city='Lahore'
let country='Pakistan'

console.log(city,country);

city='Faisalabad'

console.log(city,country);

