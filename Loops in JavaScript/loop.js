// FOR LOOPS IN JAVASCRIPT:

// 1:

// for (let i = 1; i<=5; i++){
//     console.log('Hello World');
// }



////////////////////////////////////////



// 2:

// let sum=0
// for (let i = 1;  i<=5; i++) {
//     console.log(sum+i);
//     sum=sum+i
// }
// console.log(sum);



///////////////////////////////////////



// 3:

// let n=10;
// let total=0
// for (let i = 0; i <=n; i++) {
//     if (i%2===0) {
//         total=total+i
//     }

// }
// console.log(total);


/////////////////////////////////////////////////////////////




// 4:

let primenumber = 10;

// for (let i = 2; i <= primenumber; i++) {
//     let isPrime = true;

//     for (let j = 2; j < i; j++) {
//         if (i % j === 0) {
//             isPrime = false;
//             break;
//         }
//     }
//     if (isPrime) {
//         console.log(`Prime Number: ${i}`);
//     } else {
//         console.log(`Not Prime Number: ${i}`);
//     }
// }




////////////////////////////////////////




// 5:

// let totaln = 100;
// for (let i = 1; i <= totaln; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log('FizzBuzz');
//     }
//     else if (i % 3 === 0) {
//         console.log('Fizz');

//     }
//     else if (i % 5 === 0) {
//         console.log('Buzz');

//     }
//     else{
//         console.log(i);

//     }

// }

/////////////////////////////////////////////



// 6:

// In this program we make a variable and gave it a value 5 .Then we start for loop so the row start from 1 and goes to the rows value(5). so now we enter in the for loop. Now here is a variable which container empty string ''. In next line we make an inner loop and the main thing is to remember is that the inner loop will run that much time as the outer loop . Mean to say at the start the i is 1 so it enter into the for loop and then the inner loop will run i time mean 1 time because value of i is 1.Now in inner loop we are adding a * to the pattern variable which have a empty string so as the inner loop will run 1 time so the single * will add to the pattern.Now this inner loop will finish and than in last we print the pattern value which is '*'.Now the program goes to the outerloop and the outerloop i will increase by 1 as we know i++ run after the body runs.So now in second iteration the i is 2 so it enter the body and the pattern is still '' because it will always reset at each itertaion. So now again the i is 2 so the inner loop will run i time mean two time so now it add * to pattern in first iteration and again add * to the pattern in second iteration because i was 2 so inner loop run 2 time. now again j++ and j become 3 because at first j was 1 ,than second iteration j was 2 so now it is 3 so condition checks of inner loop which is j<=i so as now j is 3 so the inner loop will stop and now the inner loop is finished and in last again we print pattern value which is now ** because our inner loop run two time and print two time **....so as soon this run at last until the outer loop condition i<=5 become false and the stars printing stops.

// let rows = 5
// for (let i = 1; i <= rows; i++) {
//     let stars = ''
//     for (let j = 1; j <= i; j++) {
//         stars += '*'
//     }
//     console.log(stars);

// }


/////////////////////////////////////////////////


// 7:

//In second program we again use this logic but now i is starting from 5 and at every iteration that i will increase i--. So again it enter the loop and see the pattern variable is empty and it goes to inner loop so now as value of i is 5 because here start it from 5 so the inner loop will run i time mean 5 time and at every iteration it add the * to the pattern variable so in first it add one start in second iteration it again add one star and as soon as the condition of inner loop become false mean j<=5 and as every time j++ j is increasing so it will reach to 5 at a time than the inner loop will stop and now in last we print the value of pattern variable which is ***** ,so now it again goes to the outer loop and decrease i by 1 because in outer loop we use i-- so now in next iteration the value of i is 4 so now the again the the inner loop will run i time mean 4 time and add 4 stars to the pattern...soon this program continue until the outer loop will value become false and the loop is stopped....


// let rows_2 = 5;
// for (let i = rows_2; i >= 1; i--) {
//     let stars = ''
//     for (let j = 1; j <= i; j++) {
//         stars += '*'
//     }
//     console.log(stars);
// }


/////////////////////////////////////////////


// The continue directive is a “lighter version” of break. It doesn’t stop the whole loop. Instead, it stops the current iteration and forces the loop to start a new one (if the condition allows).

// We can use it if we’re done with the current iteration and would like to move on to the next one.

// The loop below uses continue to output only odd values:

// for (let i = 0; i < 10; i++) {

//     // if true, skip the remaining part of the body
//     if (i % 2 == 0) {
//         continue;
//     }

//     alert(i); // 1, then 3, 5, 7, 9
// }

///////////////////////////////////////////////





// Goal of this code:
// This is a nested loop (a loop inside another loop).
// The outer loop (i) runs from 0 to 2.
// For each value of i, the inner loop (j) runs from 0 to 2.
// So we get a grid of prompts, like a 3x3 matrix (like rows and columns).
// At each cell (i, j), the user is prompted to enter a value.
// After all 9 prompts, it shows: Done!.



// important thing to note:

// This loop will run 9 time because for every iteration of i the inner loop j run from 0 to 2 so when i is 0 then inner loop will run from 0 to 2 like 0,1,2 again we come at outer loop and now i is 1 so again the inner loop will run from 0to2 (as per condition) as 0,1,2 and again when i become 2 than inner loop again run 3 time from 0 to 2 as 0,1,2..so this loop will run 9 time or you can say that we will prompt 9 time because there is 3 iterartions of i and at every i iteration the inner j loop runs 3 times from 0 to 2 so we see 9 time prompt and then the message done will show which is written down:

// for (let i = 0; i < 3; i++) {

//     for (let j = 0; j < 3; j++) {

//       let input = prompt(`Value at coords (${i},${j})`, '');
//       // what if we want to exit from here to Done (below)?
//     }
//   }

//   alert('Done!');



///////////////////////////////////////////////////////////

// WHILE LOOPS IN JAVASCRIPT:


// The “while” loop
// The while loop has the following syntax:

// while (condition) {
// code
// so-called "loop body"
// }


// While the condition is truthy, the code from the loop body is executed.
// For instance, the loop below outputs i while i < 3:

// let i = 0;
// while (i < 3) { // shows 0, then 1, then 2
//   console.log( i );
//   i++;
// }


// let i = 3;
// while (i) { // when i becomes 0, the condition becomes falsy, and the loop stops
//   console.log( i );
//   i--;
// }



////////////////////////////////////////////////////////////////


//This is a nested while loop.The logic here is we make a variable i with value 1.Now we start a while loop which will check the condition.As the condition is true because 1<=3 so we enter in the loop.Now here is another variable j which is equal to 1.After this we make another while loop which have condition that when j<=2 the loop will run,so as j=1 so 1<=2 so now we enter in the inner loop.In inner loop we console.log the value of i and j.After this console the j is increamented(j++).So again check the condition of inner loop which j<=2 so now as j++ and become 2 so now again we enter the loop and console.log i and j value .As the i is still 1 because we are still in the inner loop so i will again 1 and as j is now 2 so now j =2.After this we again increament j(j++),again the inner loop condition will check so now as j=3 and condition is j<=2 so now the condition is false so inner loop stopped now and we go down from inner loop where we are increamenting i++ so now i=2.Now we come out of outer loop also and now again the condition will check so as i=2 and condition is i<=3 so as it is true so we enter in the outer loop.Now here again the value of j=1 and after that there is again while condition so we check the condition of inner loop so as it is true 1<=2 so we enter in the loop and here we print the value of i and j so as i is now 2 and j=1 and then this line there is j++ so now j become 2 and again it will check the inner loop condition which is j<=2 so as 2<=2 is true we again enter the loop and print the value of i and j which is i=2 and j=2 and after this there is j++ so now j=3 and again the inner loop condition checks which is false now because 3<=2 is false so inner loop stops and we go down where is i++ mean now i become 3 and we again come out of outer loop and the condition will again check which is now 3<=3 which is true so again all the procedure will done as same as previous......

// some points:
// Inner loop runs completely for each single iteration of outer loop.
// j is re-declared and re-initialized every time outer loop runs. 



// These will be the answers of this loop:
// i = 1, j = 1
// i = 1, j = 2
// i = 2, j = 1
// i = 2, j = 2
// i = 3, j = 1
// i = 3, j = 2

// let i = 1;

// while (i <= 3) {
//   let j = 1;

//   while (j <= 2) {
//     console.log(`i = ${i}, j = ${j}`);
//     j++;
//   }

//   i++;
// }


////////////////////////////////////////////////////////


// let UserInput = prompt('Enter the number:');
// let UserSum = 0;
// let i = 1;

// while (i <= UserInput) {
//     if (i % 2 === 0) {
//         UserSum = UserSum + i;

//     }
//     i++;

// }
// console.log(UserSum);


////////////////////////////////////////////////////////


// let n=5;
// let i=1
// while (i<=n) {
//     let star='';
//     let z=1
//     while(z<=i){
//         star+='*'
//         z++
//     }
//     console.log(star);
//     i++
// }



/////////////////////////////////////////////////


// let f = 1;
// while (f >= 0) {
//     if (f > 100 && f % 3 == 0 && f % 5 === 0) {
//         console.log(f);
//         break;
//     }
//     f++;

// }



//////////////////////////////////////////////////////


// let counter = 3;
// let i = 1
// while (i <= counter) {
//     let password = 'python';
//     let input = prompt('Guess the password');
//     if (input == null || input === '') {
//         alert('Canceled');
//         break;
//     }
//     else {
//         if (input === password) {
//             alert('You Guessed!')
//         }
//         else {
//             if (counter - i != 0) {
//                 alert(`Wrong Guess! Try again .Counts left: ${counter - i}`);
//             }
//             else {
//                 alert('You lose')
//             }
//         }
//     }
//     i++
// }


////////////////////////////////////////////////////////////



// What this code does overall:
// Repeatedly asks the user to enter numbers.

// Keeps a running total in the variable sum.

// Stops asking when the user enters nothing, 0, or cancels.

// Then shows the total sum.

// 🔍 Line-by-line Breakdown:
// let sum = 0;
// Initializes a variable called sum with the value 0.

// This will store the total of all user-entered numbers.

// while (true) {
// This starts an infinite loop.

// It will keep running forever unless we explicitly break it.

// We'll break it manually based on the user's input.

// let value = +prompt("Enter a number", '');
// prompt("Enter a number", '') shows a prompt to the user to type a number.

// The + before prompt(...) converts the input string to a number.

// If the user enters '5', it becomes 5 (a number).

// If the user enters '0', it becomes 0.

// If the user cancels or enters nothing, it becomes NaN or 0.

// if (!value) break;
// This line exits the loop when the input is falsy.

// !value means:

// If value is 0, NaN, null, or "", this becomes true, and the loop breaks.

// let sum = 0;

// while (true) {

//     let value = +prompt("Enter a number", '');

//     if (!value) break; // (*)

//     sum += value;

// }
// alert('Sum: ' + sum)











/////////////////////////////////////////////////////////////////



// The “do…while” loop:


// The condition check can be moved below the loop body using the do..while syntax:

// do {
//   // loop body
// } while (condition);
// The loop will first execute the body, then check the condition, and, while it’s truthy, execute it again and again.

// For example:

// let j = 0;
// do {
//     alert(j);
//     j++;
// } while (j < 3);


//////////////////////////////////////////////////////////////

// let y = 1
// do {
//     let ThePassword = 'javascript123'
//     let EnterPassword = prompt('Enter the right password:')
//     if (EnterPassword === null || EnterPassword === '') {
//         alert('You Cancelled!')
//         break;

//     }
//     else {
//         if (EnterPassword === ThePassword) {
//             alert('Access Granted!')
//             break;

//         }
//         else {
//             alert('Access Denied!')
//         }
//     }
//     y++;

// } while (y >= 0);




////////////////////////////////////////////////////

// AN IMPORTANT PROPERTY FOR ALL LOOPS:

// What is outer:?

// It’s a loop label that lets us reference the outer loop from inside the inner loop.
// By using break outer;, we exit both loops immediately instead of just breaking out of the inner one.
//How does it work?
// The outer loop (i) runs from 0 to 2.
// The inner loop (j) runs from 0 to 2 each time.
// Inside the inner loop, prompt() asks for input.
// If the user enters an empty value or cancels the prompt, if (!input) evaluates to true, triggering break outer;.
// Because we reference outer:, both loops stop instantly.
// Finally, "Done!" is displayed via alert().



// Why use it?
// Normally, break only exits the innermost loop, but sometimes we need to exit multiple loops at once.
// This method is useful when nested loops depend on user input or specific conditions.

// EXAMPLE:

// outer: for (let i = 0; i < 3; i++) {
//     for (let j = 0; j < 3; j++) {
//         let input = prompt(`Value at (${i},${j})`, '');
//         if (!input) {
//             break outer; // Exits outer loop too!     } 
//         }
//     }
//     console.log("Exited both loops!");
// }
