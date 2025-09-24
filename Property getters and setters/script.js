// let student = {
//     _marks: 0,

//     // Getter
//     get grade() {
//         if (this._marks >= 80) return "A+";
//         if (this._marks >= 60) return "B";
//         return "Fail";
//     },

//     // Setter
//     set marks(value) {
//         if (value > 100 || value < 0) {
//             console.log("Invalid marks! Must be between 0 and 100.");
//         } else {
//             this._marks = value;
//             console.log("Marks updated.");
//         }
//     }
// };

// student.marks = 85;
// console.log(student.grade);




////////////////////////////////////////////



// let temp = {
//     _temprature: 0,

//     get fahrenheit() {
//         let F = this._temprature * 1.8 + 32
//         return F
//     },
//     set temprature(value) {
//         this._temprature = value
//         console.log('Temprature updated');

//     }
// }
// temp.temprature = 37;
// console.log(temp.fahrenheit);



/////////////////////////////////////////////////


// function EvenNumber(num) {
//     this._number = 0;

//     Object.defineProperty(this, "number", {
//         set: function (value) {
//             if (value % 2 === 0) {
//                 this._number = value;
//                 console.log("Even number accepted.");
//             } else {
//                 console.log("Only even numbers allowed!");
//             }
//         },
//         get: function () {
//             return this._number;
//         }
//     });
// }

// let obj = new EvenNumber();
// obj.number = 6; // ✅ Even
// obj.number = 7; // ❌ Not even
// console.log(obj.number); // shows: 6



////////////////////////////////////////////////////////



// let bankAccount = {
//     _balance: 0,  // private balance

//     // Getter to read balance
//     get currentbalance() {
//         return this._balance;
//     },

//     // Setter to deposit money (even amounts only)
//     set deposit(value) {
//         if (value % 2 === 0) {
//             this._balance += value;
//             console.log(`Deposited: ${value}`);
//         } else {
//             console.log("Please deposit an even amount.");
//         }
//     },

//     // Setter to withdraw money
//     set withdraw(value) {
//         if (value <= 0) {
//             console.log('Cannot withdraw zero or negative amount');
//         } else if (value > this._balance) {
//             console.log('Not enough balance');
//         } else {
//             this._balance -= value;
//             console.log(`Withdrawn: ${value}`);
//         }
//     }
// };

// bankAccount.deposit = 500;               // Deposit 500
// console.log(bankAccount.currentbalance); // ✅ 500

// bankAccount.withdraw = 200;              // Withdraw 200
// console.log(bankAccount.currentbalance); // ✅ 300




////////////////////////////////////////////////////////



// let user = {
//     _password: '',

//     // Getter to return password in stars
//     get hiddenpassword() {
//         let lengthOf = this._password.length;
//         let hidden = '';
//         for (let i = 0; i < lengthOf; i++) {
//             hidden += '*';
//         }
//         return hidden;
//     },

//     // Setter to set password if it is 6 characters or more
//     set password(value) {
//         if (value.length >= 6) {
//             this._password = value;
//             console.log("Password set successfully.");
//         } else {
//             console.log("Password must be at least 6 characters long.");
//         }
//     }
// };

// user.password = "12345678";               // Set password
// console.log(user.hiddenpassword);         // ********



///////////////////////////////////////////////////////




// let product = {
//     _price: 0,
//     _quantity: 0,

//     get totalprice() {
//         return this._price * this._quantity;
//     },

//     set update(price) {
//         if (price > 0) {
//             this._price = price;
//         }

//     },
//     set update2(quantity) {
//         this._quantity = quantity;
//     }

// }
// product.update = 200;
// product.update2 = 2;
// console.log(product.totalprice);




///////////////////////////////////////////////////



// let car = {
//     _speed: 0,
//     _isValid: false,

//     get status() {
//         if (!this._isValid) {
//             return 'Invalid speed input!';
//         } else if (this._speed > 120) {
//             return 'Over Speeding!';
//         } else {
//             return 'Normal';
//         }
//     },

//     set speed(value) {
//         if (value > 0 && value <= 200) {
//             this._speed = value;
//             this._isValid = true;
//         } else {
//             console.log("Value should be between 0-200.");
//             this._isValid = false;
//         }
//     }
// };

// car.speed = 200;
// console.log(car.status);



////////////////////////////////////////////////////



let obj = {
    _name: '',

    setName(value) {
        if (value.length < 6) {
            console.log("Name is too short. Enter at least 6 characters.");
        } else {
            this._name = value;
            this.getName(); // Call get method only if name is valid
        }
    },

    getName() {
        console.log("This is the new value:");
        console.log(this._name);
    }
}

// ❌ Short name — only shows warning
obj.setName("faraz"); // 5 characters

// ✅ Valid name — sets and then gets
obj.setName("farazkhan"); // 9 characters

