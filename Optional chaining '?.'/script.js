// Optional chaining '?.'

// function Student(name, grades) {
//     this.name = name;
//     this.grades = grades;

//     this.getMathGrade = function () {
//         return this.grades?.math ?? "Not Graded";
//     }
// }

// let s1 = new Student("Ali", { math: 85 });
// let s2 = new Student("Sara", {});
// let s3 = new Student("Hamza");

// console.log(s1.getMathGrade()); // 85
// console.log(s2.getMathGrade()); // "Not Graded"
// console.log(s3.getMathGrade()); // "Not Graded"


// let id = Symbol('Hello')
// alert(id.description);



// Step 1: Create a user object:

let user = {
    name: "Areeba"
};

// Step 2: Create a unique Symbol
let userSecretID = Symbol("id");

// Step 3: Add secret ID using the symbol as the key
user[userSecretID] = 9123;

// Step 4: Loop through the object
for (let key in user) {
    console.log(key + ": " + user[key]);  // Only shows 'name'
}

// Step 5: Access the hidden secret ID using the symbol
console.log("Secret ID:", user[userSecretID]);
console.log(user);


//////////////////////////////////////////////////




// Step 1: Create a unique Symbol for internal ID
const internalID = Symbol('id');

// Step 2: Create a function to generate a user object
function createUser(name, email, id) {
    return {
        name: name,
        email: email,
        [internalID]: id, // hidden ID
        getID: function () {
            return this[internalID]; // method to access hidden ID
        }
    };
}

// Step 3: Create users
let user1 = createUser("Ali", "ali@example.com", 101);
let user2 = createUser("Sara", "sara@example.com", 102);

// Step 4: Display normal properties
console.log(user1.name);   // "Ali"
console.log(user1.email);  // "ali@example.com"

// Step 5: Secret ID is NOT visible in loop
for (let key in user1) {
    console.log(key); // Only 'name', 'email', and 'getID'
}

// Step 6: Access the hidden ID safely
console.log("User1 ID:", user1.getID()); // 101
console.log("User2 ID:", user2.getID()); // 102