// try {
//     console.log('Try block starts here...');
//     console.log(x);
//     console.log('Try block ends here...');

// } catch (error) {
//     console.log('We are in Catch Block');
//     console.log("You have not define 'X'.");
//     console.log(`Error Name is: ${error.name} and Error Message is: ${error.message} `);


// }
// finally {
//     console.log('I am finally block so I will always run.');
// }





//if we want to show error ourself then we can use throw object where we can show the error according to our will.....

// try {
//     console.log(func);

// } catch (error) {
//     throw new Error("func kya ha?? Ye error dega bhai..");

// }



//as here we ask that if passcode is not equal than throw an error...that's how we can throw any error by ourself.

let PassCode = 12345;

if (PassCode === 1234) {
    console.log('Access Granted.');
}
else {
    throw new Error("Sai Password Enter krr...");

}