// let name = 'rehan';
// age = 10
// console.log(name === 'faraz' ? age * 5 : age * 10);
// console.log(result);



// let age = 18;

// let message = (age < 3) ? 'Hi, baby!' :
//     (age <= 18) ? 'Hello!' :
//         (age < 100) ? 'Greetings!' :
//             'What an unusual age!';

// console.log(message);

// let num = 2025;

// let result = num % 4 === 0 && (num % 100 !== 0 || num % 400 === 0) ? 'leap year' : 'not leap year';
// console.log(result);






// a = 1
// b = 2


// let result = (a + b < 4) ? 'Below' : 'Over';
// console.log(result);



// let login = 'Employee'

// let message = (login == 'Employee') ? 'Hello' : (login == 'Director') ? 'Greetings' : (login == '') ? 'No login' : '';
// console.log(message);


// let num = 0;
// let result = (num % 2 === 0 && num > 1) ? 'Positive even' : (num % 2 !== 0 && num > 1) ? 'Positive odd' : (num === 0) ? 'Zero' : 'Negative';
// console.log(result);






function ask(question, yes, no) {
    if (confirm(question)) yes();
    else no();
}

ask(
    "Do you agree?",
    function () { alert("You agreed."); },
    function () { alert("You canceled the execution."); }
);



