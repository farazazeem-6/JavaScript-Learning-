// let arr = ["John", "Smith"]
// let [firstname, surname] = arr
// console.log(firstname);
// console.log(surname);



// let [firstName, surname] = "John Smith".split(' ');
// console.log(firstName);
// console.log(surname);





// second element is not needed

// let [firstName, , title,last] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

// console.log(title); //Consul
// console.log(firstName);//Julius
// console.log(last);//of the Roman Republic





// let guest = "Jane";
// let admin = "Pete";

// // Let's swap the values: make guest=Pete, admin=Jane
// [guest, admin] = [admin, guest];

// console.log(`${guest} ${admin}`);



//////////////////////////////////


// The rest ‘…’:
// Usually, if the array is longer than the list at the left, the “extra” items are omitted.
// For example, here only two items are taken, and the rest is just ignored:

// let [name1, name2] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

// console.log(name1); // Julius
// console.log(name2); // Caesar


// Further items aren't assigned anywhere
// If we’d like also to gather all that follows – we can add one more parameter that gets “the rest” using three dots "...":

// let [name1, name2, ...rest] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

// rest is an array of items, starting from the 3rd one
// console.log(rest[0]); // Consul
// console.log(rest[1]); // of the Roman Republic
// console.log(rest.length); // 2

// The value of rest is the array of the remaining array elements.
// We can use any other variable name in place of rest, just make sure it has three dots before it and goes last in the destructuring assignment.

// let [name1, name2, ...titles] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
// now titles = ["Consul", "of the Roman Republic"]




////////////////////////////////



// let user = { name: "John", years: 30 };

// let { name, years: age, isAdmin = false } = user

// console.log(name); // John
// console.log(age); // 30
// console.log(isAdmin); // 




// let salaries = {
//     "John": 100,
//     "Pete": 300,
//     "Mary": 250
// };

// function topSalary(salaries) {

//     let maxSalary = 0;
//     let maxName = null;

//     for (const [name, salary] of Object.entries(salaries)) {
//         if (maxSalary < salary) {
//             maxSalary = salary;
//             maxName = name;
//         }
//     }

//     console.log(`Person name is ${maxName} with salary ${maxSalary}`);

// }
// topSalary(salaries);
