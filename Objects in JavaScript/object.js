// Objects in JavaScript:

// As we know from the chapter Data types, there are eight data types in JavaScript. Seven of them are called “primitive”, because their values contain only a single thing (be it a string or a number or whatever).
// In contrast, objects are used to store keyed collections of various data and more complex entities. In JavaScript, objects penetrate almost every aspect of the language. So we must understand them first before going in-depth anywhere else.
// An object can be created with figure brackets {…} with an optional list of properties. A property is a “key: value” pair, where key is a string (also called a “property name”), and value can be anything.
// We can imagine an object as a cabinet with signed files. Every piece of data is stored in its file by the key. It’s easy to find a file by its name or add/remove a file.

// An empty object (“empty cabinet”) can be created using one of two syntaxes:

// let user_1 = new Object(); // "object constructor" syntax
// let user_2 = {};  // "object literal" syntax

// console.log(user_1);
// console.log(user_2);

// let user = {     // an object
//     name: "John",  // by key "name" store value "John"
//     age: 30        // by key "age" store value 30
// };


// user.isAdmin = true;
// console.log(user);
// console.log(user.name);
// console.log(user.age);
// console.log(user['name']);


// To remove a property, we can use the delete operator:


// delete user.name;
// console.log(user);


// We can also use multiword property names, but then they must be quoted:

// let user = {
//     "likes birds": true  // multiword property name must be quoted
// };


// The last property in the list may end with a comma:

// let user = {
//     name: "John",
//     age: 30,
// }
// That is called a “trailing” or “hanging” comma. Makes it easier to add/remove/move around properties, because all lines become alike.Means that if we need to add another property than we don't need to go to previuos like and add come.This is a good practice to add comma after last line...



// Square brackets:


// For multiword properties, the dot access doesn’t work:
// this would give a syntax error

//user.likes birds = true


// JavaScript doesn’t understand that. It thinks that we address user.likes, and then gives a syntax error when comes across unexpected birds.

// The dot requires the key to be a valid variable identifier. That implies: contains no spaces, doesn’t start with a digit and doesn’t include special characters ($ and _ are allowed).

// There’s an alternative “square bracket notation” that works with any string:

// let user = {
//     "likes birds": 'YES',
// };

// print
// console.log(user["likes birds"]);


// delete:

// delete user["likes birds"];

// Now everything is fine.Please note that the string inside the brackets is properly quoted(any type of quotes will do).



// Square brackets also provide a way to obtain the property name as the result of any expression – as opposed to a literal string – like from a variable as follows:

// let key = "likes birds";

// same as user["likes birds"] = true;
// user[key] = true;
// Here, the variable key may be calculated at run-time or depend on the user input. And then we use it to access the property. That gives us a great deal of flexibility.

// For instance:

// Understanding: Here is an object which have two keys, name and value.Than we make a variable which is taking input from user.And at last we access the key of that 'user' object by a variable.It is same like if we write "alert(user['name'])" or "alert(user[age])",mean this will alert or print the name 'John' or age '30' and by accessing with a variable it is also same means than if the variable 'key' which is prompt from user so if user gave input 'name' than it will go in that alert as same ,like this alert(user['name']) ,so it will print John and if we gave input 'age' than it will like alert(user['age']),which will print 30.So the only point we are taking from here is that we can also access the key of the object by another variable(as we use here).

// let user_3 = {
//     name: "John",
//     age: 30
// };

// let key_1 = prompt("What do you want to know about the user?", "name");

// // access by variable
// alert(user_3[key]); // John (if enter "name")



// The dot notation cannot be used in a similar way:Like here we want to do the same thing as upper.here we make a variable 'key_2' and gave it a string 'name' ,and after than when we want to alert it like alert(user_4.key) ...(here key='name',as we declared upper)... than it will print undefined and cannot access the name of the user_4 object....
// let user_4 = {
//     name: "John",
//     age: 30
// };

// let key_2 = "name";
// alert(user_4.key) // undefined






// Computed properties:
// We can use square brackets in an object literal, when creating an object. That’s called computed properties.

// For instance:

// let fruit_2 = prompt("Which fruit to buy?", "apple");

// let bag_2 = {
//     [fruit_2]: 5, // the name of the property is taken from the variable fruit
// };

// alert(bag.apple); // 5 if fruit="apple"
// The meaning of a computed property is simple: [fruit] means that the property name should be taken from fruit.
// So, if a visitor enters "apple", bag will become {apple: 5}.



// Essentially, that works the same as:

// let fruit_3 = prompt("Which fruit to buy?", "apple");
// let bag = {};

// take property name from the fruit variable
// bag[fruit_3] = 5;
// …But looks nicer.


// We can use more complex expressions inside square brackets:

// let fruit = 'apple';
// let bag = {
//     [fruit + 'Computers']: 5 // bag.appleComputers = 5
// };
// console.log(bag); result={appleComputers:5}

// Square brackets are much more powerful than dot notation. They allow any property names and variables. But they are also more cumbersome to write.
// So most of the time, when property names are known and simple, the dot is used. And if we need something more complex, then we switch to square brackets.









// Property existence test, “in” operator:
// A notable feature of objects in JavaScript, compared to many other languages, is that it’s possible to access any property. There will be no error if the property doesn’t exist!

// Reading a non-existing property just returns undefined. So we can easily test whether the property exists:

// let user = {};

// alert(user.noSuchProperty === undefined); // true means "no such property"



// There’s also a special operator "in" for that.

// The syntax is:
// "key" in object
// For instance:

// let user = { name: "John", age: 30 };
// alert("age" in user); // true, user.age exists
// alert("blabla" in user); // false, user.blabla doesn't exist
// Please note that on the left side of in there must be a property name. That’s usually a quoted string.

// If we omit quotes, that means a variable should contain the actual name to be tested. For instance:
// let user = { age: 30 };
// let keys = "age";
// alert(keys in user); // true, property "age" exists


// Why does the in operator exist? Isn’t it enough to compare against undefined?
// Well, most of the time the comparison with undefined works fine. But there’s a special case when it fails, but "in" works correctly.
// It’s when an object property exists, but stores undefined:

// let obj = {
//     test: undefined
// };

// alert(obj.test); // it's undefined, so - no such property?

// alert("test" in obj); // true, the property does exist!
// In the code above, the property obj.test technically exists. So the in operator works right.

// Situations like this happen very rarely, because undefined should not be explicitly assigned. We mostly use null for “unknown” or “empty” values. So the in operator is an exotic guest in the code.








// 🔍 Checking if Property Exists:

// console.log("name" in person); // true
// console.log("salary" in person); // false






// ✅ Nested Objects (Objects inside Objects):

// let user = {
//     name: "John",
//     address: {
//         city: "Paris",
//         zip: "75001"
//     }
// };

// console.log(user.address.city); // Paris






// 📜 Object Methods (Functions inside Objects):
// Objects can have functions as properties. These are called methods.


// let user = {
//     name: "John",
//     greet: function () {
//         console.log("Hello, " + this.name);
//     }
// };

// user.greet(); // Hello, John
// 'this' keyword refers to the current object.






// 🧪 Built-in Object Methods:


// let user = {
//     name: 'John',
//     greet: function () {
//         console.log('Hello ' + this.name);

//     }
// }
// Object.keys(obj)
// Returns an array of keys.

// console.log(Object.keys(user)); // ["name", "greet"]


// Object.values(obj)
// Returns an array of values.
// console.log(Object.values(user)); // ["John", function...]


// Object.entries(obj)
// Returns an array of key-value pairs.
// console.log(Object.entries(user)); // [["name", "John"], ["greet", function]]








// 📦 Cloning an Object (Copy):

// let person1 = {
//     name: "Alice",
//     age: 25
// };

// let person2 = { person1 }; // Shallow copy
// person2.name = "Bob";

// console.log(person1.name); // Alice
// console.log(person2.name); // Bob








// 🔐 Object.freeze() and Object.seal():


// Object.freeze(obj)
// Makes the object immutable (can’t add, delete, or change properties).

// Object.seal(obj)
// You can change values, but can’t add or delete properties.

// let user = {
//     name: "John",
// };

// Object.seal(user);
// user.age=32; //will not add new properties but can change the existing properties values

// Object.freeze(user);
// user.name = "Jane"; // Will not change even cannot change the existing properties values






// ⚠️ Object Comparison (Advanced Tip)
// Two objects are never equal even if they look the same:

// let a = { name: "John" };
// let b = { name: "John" };

// console.log(a === b); // false
// They are two different objects in memory.




// The "for..in" loop:
// To walk over all keys of an object, there exists a special form of the loop: for..in. This is a completely different thing from the for(;;) construct that we studied before.

// The syntax:

// for (key in object) {
// executes the body for each key among object properties
// }


// For instance, let’s output all properties of user:

// let user = {
//   name: "John",
//   age: 30,
//   isAdmin: true
// };

// for (let key in user) {
//   // keys
//   alert( key );  // name, age, isAdmin
//   // values for the keys
//   alert( user[key] ); // John, 30, true
// }
// Note that all “for” constructs allow us to declare the looping variable inside the loop, like let key here.
// Also, we could use another variable name here instead of key. For instance, "for (let prop in obj)" is also widely used.





//////////////////////////////////////////////

// An important information about the objects is that the objects are never copied.For example we make a variable and store a preemtive value like a string in it.Now we again make a variable and gave him the first variable as a value,so now both will have same value for example let message='hello' and let greet = message ,so now both variable are storing 'hello',so the data is copied but in object the object is never copied.Only the refrence is copied.Now what is refrence.Reference means that we have a user object,so the user is just the refrence to that object mean to say it is just like a paper on which the location of object is written.The object is stored somewhere in the memory and that object name is like a person who have the location of that so that we can use that refrence and access to object,so now if we try to copied it as we do in preemtive value,the object will not copied but just it's reference will copied. Here below is an example to understand it carefully that the reference of object is just copied not the object itself copied.The object also remain one in the memory.

// let user={
//     name:'John'
// }
// let admin=user;
// admin.name='Peter';

// console.log(admin); //Peter
// console.log(user); //Peter









// Cloning and merging, Object.assign:

// So, copying an object variable creates one more reference to the same object.
// But what if we need to duplicate an object?
// We can create a new object and replicate the structure of the existing one, by iterating over its properties and copying them on the primitive level.
// Like this:

// let user = {
//     name: "John",
//     age: 30
// };

// let clone = {}; // the new empty object

// let's copy all user properties into it

// for (let key in user) {
//     clone[key] = user[key];

// }

// now clone is a fully independent object with the same content
// clone.name = "Pete"; // changed the data in it

// console.log(user.name);  // still John in the original object



// We can also use the method Object.assign.

// The syntax is:

// Object.assign(dest, ...sources)


// The first argument dest is a target object.
// Further arguments is a list of source objects.
// It copies the properties of all source objects into the target dest, and then returns it as the result.


// let user = {
//   name: "John",
//   age: 30
// };

// let clone = Object.assign({}, user);

// alert(clone.name); // John
// alert(clone.age); // 30

// Here it copies all properties of user into the empty object and returns it.






////////////////////////////////////////////////////////////


// Nested cloning:

// Until now we assumed that all properties of user are primitive. But properties can be references to other objects.
// Like this:

// let user_3 = {
//   name: "John",
//   sizes: {
//     height: 182,
//     width: 50
//   }
// };

// alert( user_3.sizes.height ); // 182
// Now it’s not enough to copy clone.sizes = user.sizes, because user.sizes is an object, and will be copied by reference, so clone and user will share the same sizes:

// let user_4 = {
//   name: "John",
//   sizes: {
//     height: 182,
//     width: 50
//   }
// };

// let clone_4 = Object.assign({}, user_4);

// alert( user_4.sizes === clone_4.sizes ); // true, same object

// // user and clone share sizes
// user.sizes.width = 60;    // change a property from one place
// alert(clone.sizes.width); // 60, get the result from the other one


// To fix that and make user and clone truly separate objects, we should use a cloning loop that examines each value of user[key] and, if it’s an object, then replicate its structure as well. That is called a “deep cloning” or “structured cloning”. There’s structuredClone method that implements deep cloning.







///////////////////////////////////////////////////////




// structuredClone:

// The call structuredClone(object) clones the object with all nested properties.
// Here’s how we can use it in our example:

// let user_2 = {
//   name: "John",
//   sizes: {
//     height: 182,
//     width: 50
//   }
// };

// let clone_2 = structuredClone(user_2);

// alert( user.sizes === clone.sizes ); // false, different objects
// user and clone are totally unrelated now

// user_2.sizes.width = 60;    // change a property from one place
// alert(clone_2.sizes.width); // 50, not related


// The structuredClone method can clone most data types, such as objects, arrays, primitive values.



// Although, there are cases when structuredClone fails.
// For instance, when an object has a function property:

// error
// structuredClone({
//   f: function() {}
// });


// Function properties aren’t supported.
// To handle such complex cases we may need to use a combination of cloning methods, write custom code or, to not reinvent the wheel, take an existing implementation, for instance _.cloneDeep(obj) from the JavaScript library lodash.



//////////////////////////////////////////////


// 'this' keyword in JavaScript:

// It’s common that an object method needs to access the information stored in the object to do its job.
// For instance, the code inside user.sayHi() may need the name of the user.
// To access the object, a method can use the this keyword.
// The value of this is the object “before dot”, the one used to call the method.
// For instance:


// let user_5 = {
//   name: 'John',
//   age: 22,
//   sayHi() {
//     console.log(this.name);

//   }
// }
// console.log(user_5);
// user_5.sayHi()

// Here during the execution of user.sayHi(), the value of 'this' will be 'user'.
// Technically, it’s also possible to access the object without this, by referencing it via the outer variable:

// let user_6 = {
//   name: "John",
//   age: 30,

//   sayHi() {
//     alert(user.name); // "user" instead of "this"
//   }

// };


// …But such code is unreliable. If we decide to copy user to another variable, e.g. admin = user and overwrite user with something else, then it will access the wrong object.
// That’s demonstrated below:

// let user = {
//   name: "John",
//   age: 30,

//   sayHi() {
//     alert( user.name ); // leads to an error
//   }

// };


// let admin = user;
// user = null; // overwrite to make things obvious

// admin.sayHi(); // TypeError: Cannot read property 'name' of null
// If we used this.name instead of user.name inside the alert, then the code would work.




///////////////////////////////////////////////////////////



// “this” is not bound:


// In JavaScript, keyword this behaves unlike most other programming languages. It can be used in any function, even if it’s not a method of an object.
// There’s no syntax error in the following example:

// function sayHi() {
//   alert( this.name );
// }


// The value of this is evaluated during the run-time, depending on the context.
// For instance, here the same function is assigned to two different objects and has different “this” in the calls:

// let user_7 = { name: "John" };
// let admin_2 = { name: "Admin" };

// function sayHi() {
//   alert( this.name );
// }

// use the same function in two objects
// user_7.f_ = sayHi;
// admin_2.f = sayHi;

// these calls have different this
// "this" inside the function is the object "before the dot"
// user_7.f(); // John  (this == user)
// admin_2.f(); // Admin  (this == admin)

// admin['f'](); // Admin (dot or square brackets access the method – doesn't matter)
// The rule is simple: if obj.f() is called, then this is obj during the call of f. So it’s either user or admin in the example above.



// let user = {   
//     name: 'faraz',
//     hello() {
//         console.log(this); // Now this refers to user
//     }
// }
// user.hello()



//////////////////////////////////////////////////////////////



// Arrow functions have no “this”:


// Arrow functions are special: they don’t have their “own” this. If we reference this from such a function, it’s taken from the outer “normal” function.
// For instance, here arrow() uses this from the outer user.sayHi() method:

// let user = {
//   firstName: "Ilya",
//   sayHi() {
//     let arrow = () => alert(this.firstName);
//     arrow();
//   }
// };

// user.sayHi(); // Ilya

// That’s a special feature of arrow functions, it’s useful when we actually do not want to have a separate this, but rather to take it from the outer context. Later in the chapter Arrow functions revisited we’ll go more deeply into arrow functions.
// Arrow functions are lexically bound - they capture this from where they're defined, not from how they're called.

// Compare with a regular function:

// let user = {
//   firstName: "Ilya",
//   sayHi() {
//     let regularFunc = function() {
//       alert(this.firstName); // this would be undefined or global object
//     };
//     regularFunc(); // Won't work as expected
//   }
// };
// In this case, this inside regularFunc would not refer to user because regular functions get their own this based on how they're called (and regularFunc() is called without any object context).
// The arrow function "inherits" the correct this, which is why it works perfectly for callbacks and nested functions where you want to preserve the outer context.


// The key insight you got:

// Arrow functions don't create their own this - they inherit it from their parent scope
// Regular functions get their own this based on how they're called
// So arrow functions are perfect when you want to preserve the this context from an outer method




//////////////////////////////////////////


// Create an object calculator with three methods:

// read() prompts for two values and saves them as object properties with names a and b respectively.
// sum() returns the sum of saved values.
// mul() multiplies saved values and returns the result.


// let calculator = {
//   sum() {
//     return this.a + this.b;
//   },

//   mul() {
//     return this.a * this.b;
//   },

//   read() {
//     this.a = +prompt('a?', 0);
//     this.b = +prompt('b?', 0);
//   }
// };

// calculator.read();
// alert(calculator.sum());
// alert(calculator.mul());


///////////////////////////////////////////////////////



// Chaining:

// There’s a ladder object that allows you to go up and down:

// let ladder = {
//   step: 0,
//   up() {
//     this.step++;
//   },
//   down() {
//     this.step--;
//   },
//   showStep: function () { // shows the current step
//     alert(this.step);
//   }
// };


// Now, if we need to make several calls in sequence, we can do it like this:

// ladder.up();
// ladder.up();
// ladder.down();
// ladder.showStep(); // 1
// ladder.down();
// ladder.showStep(); // 0


// Modify the code of up, down, and showStep to make the calls chainable, like this:
// ladder.up().up().down().showStep().down().showStep(); // shows 1 then 0










let student = {
  name: 'Sam',
  age: 21,
  introduce: function () {
    alert(`Hi,my name is ${this.name} and I am ${this.age} years old...`)
  }
}

student.introduce();