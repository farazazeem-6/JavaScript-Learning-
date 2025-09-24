let user = {
    name: 'faraz',
    age: 22,
}

let descr=Object.getOwnPropertyDescriptor(user,'name');
console.log(descr);




// +++++++++++++++++++++++++++++++++++++++++++++++++++++



// let obj = {};
// Object.defineProperty(obj, 'name', {
//     value: 'rehan',
//     writable: false,
//     enumerable: true,
//     configurable: true,

// })
// console.log(obj);
// let dis=Object.getOwnPropertyDescriptor(obj,'name');
// console.log(dis);


// obj.name = 'Ali';
// console.log(obj);




// +++++++++++++++++++++++++++++++++++++++++++++++++++++



// let obj2 = {};
// Object.defineProperty(obj2, 'name', {
//     value: 'Hassan',
//     enumerable: false,
// })
// console.log(obj2);

// console.log(Object.keys(obj2));



// +++++++++++++++++++++++++++++++++++++++++++++++++++++



// let obj3 = {};
// Object.defineProperty(obj3, "id", {
//     value: 123,
//     configurable: false
// });
// delete obj.id; // ❌ doesn't delete
// console.log(obj.id); // 123




// +++++++++++++++++++++++++++++++++++++++++++++++++++++




// let user = {};

// Object.defineProperty(user, 'username', {
//     value: 'Faraz',
//     writable: false
// })

// console.log(user.username); 

// user.username = "Ali";
// console.log(user.username);





// +++++++++++++++++++++++++++++++++++++++++++++++++++++




// let user = {
//     name: "Faraz"
// };

// Object.defineProperty(user, 'password', {
//     value: '12345',
//     enumerable: false,
// })

// for (let key in user) {
//     console.log(key); // should only show: name
// }

// console.log(user.password); // should still print: "12345"





// +++++++++++++++++++++++++++++++++++++++++++++++++++++




// let user = {};

// Object.defineProperty(user, 'id', {
//     value: '101',
//     writable: false,
//     enumerable: false,
//     configurable: false,
// })

// console.log(user.id); // should print: 101

// delete user.id;
// console.log(user.id); // should still print: 101

// user.id = 200;
// console.log(user.id); // should still print: 101


