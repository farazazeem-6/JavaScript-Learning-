// Map and Set:

// let obj = new Object();
// console.log(obj);

// let arr=new Array();
// console.log(arr);



////////////////////////////////////

// If we want to inherit the properties of one object to another than we can use __proto__ to make it. Now if we want to access the proeprties of object 1 in object 2 than we can access it.....there are two or more than two ways to proto one object to another.We can proto that object 1 in tha paranthesis of object 2 or we can seprately proto them as I do in below....

// let obj1 = {
//     name: 'faraz',
//     greet: function () {
//         return this;
//     }
// }
// let obj2 = {
//     roll: '15',
//     // __proto__: obj1...........first way to proto one obj to another

// }
// obj2.__proto__ = obj1 //another way to proto one object to another
// console.log(obj1);
// console.log(obj2.name);


/////////////////////////

// Set:

// Set have only unique values. We can use add, delete or many other functions with Set. 


// let Array_1 = [1, 2, 3, 4, 5];
// let NewSet = new Set();
// console.log(NewSet);
// NewSet.add(6);
// console.log(NewSet);
// console.log(NewSet.size);
// console.log(NewSet.has(2));

// console.log(NewSet.delete(2));
// console.log(NewSet);
// console.log(NewSet.clear());
// console.log(NewSet);


// let object_1 = { name: 'faraz', }
// NewSet.add(object_1);
// console.log(NewSet);

// for (const element of NewSet) {
//     console.log(element);

// }
// NewSet.forEach(element => {
//     console.log(element);

// })



// Map in JavaScript:

// In Map we can store key and value pairs just like an object.In map duplicity is not allowed mean the value can be same but the key cannot be same.If we same aother key than it will override its value...

// let obj1 = { a1: 2 };
// let obj2 = { a2: 2 };

//if we again make a property with the same key than it will not add as new proeprty but override the previous one....
// obj2 = { a2: 3 }

// const combined = { ...obj1, ...obj2 };  // merge into one object

// const myMap = new Map(Object.entries(combined)); //it convert each property into separate array...

// console.log(myMap);



// OR WE CAN ALSO PASS THE OBJECTS PROPERTIES LIKE THIS DIRECTLY IN MAP FUNCTION:

// let NewMap = new Map([['a1', 2,], ['a2', 3]])

// console.log(NewMap);


//////////////////////////////////////////////////////



// let key = { id: 1 };

// let userMap = new Map();
// userMap.set("name", "Aisha");
// userMap.set("age", 22);
// userMap.set(key, "Admin");

// console.log(userMap.get("name")); // Aisha
// console.log(userMap.get("age"));  // 22
// console.log(userMap.get(key));    // Admin ✅



//////////////////////////////////////////////////////



// let map = new Map();
// map.set("name", "Aisha");
// map.set("age", 22);
// map.forEach((value, key) => {
//     console.log(`${key} => ${value}`);
// });



/////////////////////////////////////////////////////////



// let map = new Map();
// map.set("name", "Aisha");
// map.set("age", 22);

// let result = []; // manually create array

// map.forEach((value, key) => {
//     result.push(`${key} => ${value}`); // manually push each result
// });

// console.log(result); // [ 'name => Aisha', 'age => 22' ]


////////////////////////////////////////////////////////////




// WeakSet:

// In WeakSet we can only store object not any number,string or anything.And we cannot iterate on a WeakSet object mean we cannot foreach or get the property in WeakSet. 

// let WSet = new WeakSet()
// // WSet.add(2) //it will gave an error because we can only store an object in weakset...
// let ob1 = { name: 'rehan', };
// let ob2 = {};
// WSet.add(ob1);
// WSet.add(ob2);
// console.log(WSet.has(ob2));
// console.log(WSet);





// WeakMap:



// In WeakMap the key should always be an object, not any number,string or anything.And we cannot iterate on a WeakMap object mean we cannot foreach or get the property in WeakMap. 

// let WMap = new WeakMap()
// WSet.add(2) //it will gave an error because we can only store an object in weakset...
// let ob3 = { name: 'rehan', };
// let ob4 = {};
// WMap.set(ob1, 'hello'); //here the obj1 will act as a key and the 'hello' will act as the value of that key so as obj1 is an object 'name:rehan' so now the key is 'name:rehan' and the value is 'hello'.
// WMap.set(ob2, 'world'); //here obj2 is the key and 'world' is value of this key and so as obj2 is an empty object so key is {} and the value is 'world'.
// console.log(WMap.has(ob2));
// console.log(WMap);





////////////////////////////////////////////////////////

// let map = new Map();

// map.set('1', 'str1');   // a string key
// map.set(1, 'num1');     // a numeric key
// map.set(true, 'bool1'); // a boolean key

// console.log(map.get('1')); // 'num1'
// console.log(map.get(1)); // 'str1'

// console.log(map.size); // 3


//////////////////////////////


// let john = { name: "John" };

// // for every user, let's store their visits count
// let visitsCountMap = new Map();

// // john is the key for the map
// visitsCountMap.set(john, 123);

// // alert( visitsCountMap.get(john) ); // 123
// console.log(visitsCountMap.get(john));




////////////////////////////////////////////




// let john = { name: "John" };
// let ben = { name: "Ben" };

// let visitsCountObj = {}; // try to use an object

// visitsCountObj[ben] = 234; // try to use ben object as the key
// visitsCountObj[john] = 123; // try to use john object as the key, ben object will get replaced

// // That's what got written!
// console.log(visitsCountObj["[object Object]"]); // 123



///////////////////////////////////////////////


// array of [key, value] pairs:

// let map = new Map([
//     ['1', 'str1'],
//     [1, 'num1'],
//     [true, 'bool1']
// ]);

// console.log(map.get('1'));


// let map = new Map([
//     ['1', 'str1'],
//     [1, 'num1'],
//     [true, 'bool1']
// ]);

// let firstArray = [...map.entries()][0]; 
// console.log(firstArray);



/////////////////////////////////////////////


// let values = ["Hare", "Krishna", "Hare", "Krishna",
//     "Krishna", "Krishna", "Hare", "Hare", ":-O"
// ];

// function unique(arr) {
//     return Array.from(new Set(arr))

// }
// let result = unique(values);
// console.log(result);



///////////////////////////////////////////



//WE WANT TO CHECK HERE THE MOST FREQUENT ARRAY.WE MADE A FUNCTION AND GAVE PASSES IT A PARAMETER 'ARR'.THEN WE MADE A MAP FUNCTION VARIABLE.AFTER THIS WE RUN A FOR OF LOOP ON THE ARRAY AND CHECK THAT IF THE ITEM IS PRESENT IN OUR MAP VARIABLE THAN SET THE KEY (ITEM) AND THE VALUE OF THAT STRING AND PLUS 1 IN THAT,AND IF NOT PRESENT THAN JUST SET THE KEY AND THE VALUE=1 IN THE MAP.SO IT WILL CHECK FOR EVERY ITEM AND IT ITEM IS AVAILABLE LIKE APPLE : 1 SO NOW IF AGAIN ITEM IS APPLE THAN WE SET MAP=APPLE :1+1 MEAN IT ALREADY HAVE VALUE 1 AND IF IT AGAIN COME THAN WE AGAIN PLUS 1 IN THAT.IF APPLE COME ANOTHER TIME THAN AGAIN MAP=APPLE:2+1...SO AS SOON AS THIS LOOP WILL RUN....

//AFTER THIS WE MADE TWO VARIABLE,ONE FOR STORING KEYS AND ONE FOR VALUES.NOW WE RUN THE LOOP ON THE KEYS AND VALUES OF THE MAP.SO NOW IF THE VALUE OF THE KEY IN MAP IS GREATER THAN OUR COUNT VARIABLE THAN WE MAKE THE COUNT = VALUE...LIKE COUNT WAS 0 AT START AND OUR VALUE OF APPLE WAS 2 SO WE SET COUNT =VALUE (0=2),SO NOW COUNT IS 2...AND WE SET OUR SECOND VARIABLE = KEY OF OUR MAP...THIS IS HOW WE CHECK THE MOST FREQUENT ITEM IN OUR ARRAY............




// arr = ["apple", "banana", "apple", "orange", "banana", "apple"];

// function findMostFrequent(arr) {
//     const NewMap = new Map();
//     for (const item of arr) {
//         if (NewMap.has(item)) {
//             NewMap.set(item, NewMap.get(item) + 1);

//         }
//         else {
//             NewMap.set(item, 1)
//         }

//     }
//     // return NewMap;
//     let count = 0;
//     let frequentItem = null;
//     for (const [key, value] of NewMap) {
//         if (value > count) {
//             count = value;
//             frequentItem = key;

//         }
//     }
//     return frequentItem;
// }
// let result = findMostFrequent(arr);
// console.log(result);





/////////////////////////////////////////////////



// function getUniqueAcrossArrays(...arr) {
//     const flat = arr.flat(Infinity);
//     // let NewSet = new Set();
//     return [...new Set(flat)]

// }
// let result = getUniqueAcrossArrays([1, 2, 3], [2, 3, 4], [4, 5, 6])
// console.log(result);




///////////////////////////////////////////////////

// function groupAnagrams(words) {
//     const map = new Map();
//     for (const word of words) {
//         let split = word.split('').sort().join('')

//         if (!map.has(split)) {
//             map.set(split, [])

//         }
//         map.get(split).push(word)
//     }
//     return Array.from(map.values());


// }
// console.log(groupAnagrams(["listen", "silent", "enlist", "rat", "tar", "art"]));



/////////////////////////////////////////////////////////////



// function getArrayIntersection(arr1, arr2) {
//     let array1 = new Set(arr1)
//     return arr2.filter(item => array1.has(item))

// }
// console.log(getArrayIntersection([1, 2, 3], [2, 3, 4, 5]));



/////////////////////////////////////////


// function firstUniqueChar(str) {
//     let NewMap = new Map();
//     for (let char of str) {
//         NewMap.set(char, (NewMap.get(char) || 0) + 1)
//     }
//     for (let char of str) {
//         if (NewMap.get(char) === 1) {
//             return char

//         }

//     }
//     return null
// }
// console.log(firstUniqueChar('aaabbbddd'));
// console.log(firstUniqueChar('aaabbbcddd'));



//////////////////////////////////////////////


// function checkrepeat(str) {
//     let NewSet = new Set();
//     for (const char of str) {
//         if (NewSet.has(char)) {
//             return char;
//         }
//         else {
//             NewSet.add(char)
//         }
//     }
//     return null;

// }
// console.log(checkrepeat('aabbcdd'));



////////////////////////////////////////////////////


// let values = ["Hare", "Krishna", "Hare", "Krishna",
//     "Krishna", "Krishna", "Hare", "Hare", ":-O"
// ];


// function unique(arr) {
//     return [...new Set(arr)]

// }
// console.log(unique(values));



///////////////////////////////////////////////////



// let userInfo = new WeakMap();
// let user = { name: "Ali" };

// userInfo.set(user, { age: 25 }); // Store extra info
// console.log(userInfo.get(user)); // { age: 25 }

// user = null; // Object disappears, info is removed too!
// console.log(userInfo.get(user));














// function factorial(n) {
//     if (n < 0) {
//         return undefined;
//     }
//     let result = 1;
//     for (let i = 2; i <= n; i++) {
//         result *= i;
//     }
//     return result;
// }


// console.log(factorial(5)); 


//////////////////////////////////////////


// let user = {
//     name: "Ali",
//     address: {
//         city: "Lahore",
//         zip: 54000
//     }
// };

// let result = user?.address?.area;
// console.log(result);


/////////////////////////////////////////////



// ✅ 4. Use Map to store student names as keys and their marks as values. Then, write code to return the name(s) of the highest-scoring student(s).



// let map = new Map()
// map.set('Ali', 50)
// map.set('Ahmed', 80)
// map.set('Aryan', 70)
// map.set('Abdullah', 60)


// let maxscore=Math.max(...map.values())
// console.log(maxscore);





// function countCharacters(str) {
//     let charCount = new Map(); // Using Map for efficient lookup

//     for (let char of str) {
//         charCount.set(char, (charCount.get(char) || 0) + 1);
//     }

//     return Object.fromEntries(charCount); // Convert Map to a regular object
// }

// // Example usage:
// console.log(countCharacters("hello")); 
// // Output: { h: 1, e: 1, l: 2, o: 1 }






// ✅ 6. Create a constructor function Person that accepts name and age. Add a method sayHello() inside it using this. Create two persons and call sayHello on both.



// function Person(name, age) {
//     this.name = name;
//     this.age = age;
//     this.sayHello = function () {
//         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
//     };
// }

// let person1 = new Person('Faraz', 22);
// let person2 = new Person('Ali', 24);

// person1.sayHello(); // Hello, my name is Faraz and I am 22 years old.
// person2.sayHello(); // Hello, my name is Ali and I am 24 years old.




/////////////////////////////////////////


// let arr = [1, 2, 3];
// arr[5] = 10;
// console.log(arr.length);
// console.log(arr[3]);



////////////////////////////////////////////////




// 8. Show how copying an object by reference can cause unintended changes. Then show how to properly clone it.


// let obj1 = {
//     name: 'faraz',
//     age: 22,
//     class: 12,
// }
// // let obj2={}
// // Object.assign(obj2,obj1)
// // console.log(obj2.class);


// let clone = structuredClone(obj1)
// console.log(clone.name);
// console.log(clone);



// ✅ 9. Create an array of numbers and use .filter() and .map() to first select even numbers, then double them. Show the final output.


// let arr = [1, 2, 3, 4, 5];
// let result = arr.filter(n => n % 2 === 0).map(n => n + n)

// console.log(result);



////////////////////////////////////////

// let person = {
//     name: "Ahmed",
//     getName: function () {
//         return this.name;
//     }
// };

// let getName = person.getName.bind(person);
// console.log(getName());  
