// In prompt() we can take an input from user in pop-up.Here we can gave a text value that we want to show to the user and also gave a default value:


// let age = prompt('How old are you?',18);


// let isBoss = confirm("Are you the boss?");

// alert( isBoss ); // true if OK is pressed


// let result = confirm('Do you want to continue?');

// if (result) {
//     alert('You pressed OK!');
// } else {
//     alert('You pressed Cancel!');
// }


// EXERCISE QUESTIONS:
// 1:

// let UserName=prompt("What is your name?");
// console.log(UserName);

// alert(`Your name is ${UserName}.`);


// 2:

// let InputName=prompt('Enter your name!');

// if (InputName) {
//     alert(`Your name is ${InputName}`);

// }
// if (InputName==="") {
//     alert('You have not entered any name');

// } 
// if(InputName===null){
//     alert('You press cancel!');
// }


// 3:

// let checkage = prompt("Enter your age:");

// if (checkage === null) {
//     alert("You have not enterned any value!(refresh the page and input again)")
// }
// else{
//     let userage = Number(checkage);
//     if (isNaN(userage)) {
//         alert("Refresh the page is enter a valid number!");
//     }
//     else if (userage >= 18) {
//         alert("You are adult");
//     }
//     else {
//         alert("You are under age!");
//     }
// }



// 4:

// let file=confirm("Do you really want to delete this file?")

// if (file) {
//     alert("File deleted.");
// }
// else{
//     alert("Operation cancelled.");
// }




// 5:

// let usernumber=prompt('Enter a number:');
// if (usernumber===null || usernumber==="" || isNaN(usernumber)) {
//     alert("No input given!");
// }
// else{
//     let intnumber=Number(usernumber);
//     if (intnumber%2==0) {
//         alert('This is an even number...');
        
//     }
//     else{
//         alert('This is an odd number!');
//     }
// }


// 5:

let ans=confirm("Do you want to participate in the quiz?");
if (ans==false) {
    alert("Maybe next time!");
    
}
else{
    let useranswer=prompt("What is 2 + 2?");
    if (useranswer==4) {
        alert("Correct!");
        
    }
    else{
        alert("Wrong!")
    }
}









