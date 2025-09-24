// function sayHiBye(firstName, lastName) {

//     // helper nested function to use below
//     function getFullName() {
//         return firstName + " " + lastName;
//     }

//     alert("Hello, " + getFullName());
//     alert("Bye, " + getFullName());

// }
// sayHiBye('faraz', 'azeem');




function sayHi() {
    var phrase; // declaration works at the start...

    alert(phrase); // undefined

    phrase = "Hello"; // ...assignment - when the execution reaches it.
    alert(phrase);
}

sayHi();