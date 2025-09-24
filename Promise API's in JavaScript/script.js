// There are fourcommonly used Promise API'S:

// 1: Promise.all();
// 2: Promise.allSettled();
// 3: Promise.race();
// 4: Promise.any()




// 1:Promise.all();

// Promise.all() is use to make multiple promise calls like we want to make 4-5 promise calls in parallel than we can use promise.all().It takes array or itearables of prmomises in it.For example there are 3 promise call Promise.all([p1,p2,p3]) and they take different time to complete like the p1 take 3s ,the p2 take 2s and p1 take 1s so in this case the output will return after 3s because Promise.all() will wait for all promises to complete and than it will show the result collectively.And if any of fail for example if p1 is fail than it will throw the same error the error that promise call gaves.And if any of them got error than all remaining will also not run because promise.all() gave us collectively results.


// const p1 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve('P1 Success')
//     }, 1000)
// })
// const p2 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         // resolve('P2 Success')
//         reject('P2 Fails')
//     }, 2000)
// })
// const p3 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve('P3 Success')
//     }, 3000)
// })

// Promise.all([p1, p2, p3]).then(result => {
//     console.log(result);
// })
//     .catch(function (err) {
//         console.error(err)
//     })



// 2: Promise.allSettled();

//Promise.allSettled() is same as promise.all() in first case like it will runs multiple promise together in parallel and return us output collectively after all the promises are setteled.But a major difference between promise.all() and promise.allsettled() is that when each of promise will fail than remaining will not stop running but the remaining will complete and after the all promises settled,we get output of array.In promise.all() if any promise fail than it throw error at that time and stop but in allsettled() it will not throw error at that time and will wait to execute other promises. For example we have 3 promise and we make them call use allsettled([p1,p2,p3]),so if any of fail ,let p2 fails than it will not throw error at that time but will wait for others to complete and when all promises are settled than will return the output like this ([result1,err,result3]) ,like if p2 gave error than it will return the output of result with same number of promises and those promises that gave error,allsettled will show that error at that place of array....Remember that it return objects of output.




// const p1 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve('P1 Success')
//     }, 1000)
// })
// const p2 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         // resolve('P2 Success')
//         reject('P2 Failed')
//     }, 2000)
// })
// const p3 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve('P3 Success')
//     }, 3000)
// })

// Promise.allSettled([p1, p2, p3]).then(result => {
//     console.log(result);
// })






// 3: Promise.race();

// As you can understand from its name the Promsie.race() is just same as a race between promises. For example we made three promise call in parallel,So now if these promises are Promise.race([p1,p2,p3]),so now if any of them setteled first than the result will return that promise. Mean if p3 take 2s which is less than all other promises time to settled than the promise.race() will return the output of that promise and ignore the remaings.It is completely like a race like in race when a person comes first than he is declared winner and all other racers are ignore no matter they still running or not.There is same case as race.When a promise settled down first than the output will just that promise output and all others will be ignore.A below example will make you concept more good.




// const p1 = new Promise(resolve => setTimeout(() => resolve('🏃‍♂️ p1 finished'), 3000));
// const p2 = new Promise(resolve => setTimeout(() => resolve('🚴‍♀️ p2 finished'), 1000));

// const p1 = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//         resolve('🏃‍♂️ p1 finished')
//     }, 3000)

// })
// p1.then(function (result) {
// console.log(result);

// })

// Promise.race([p1, p2]).then(result => {
//     console.log('Winner:', result); // 🚴‍♀️ p2 finished
// });






// const p1 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         // resolve('P1 Success')
//         reject('P1 Fails')
//     }, 1000)
// })
// const p2 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         // resolve('P2 Success')
//         reject('P2 Failed')
//     }, 2000)
// })
// const p3 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve('P3 Success')
//     }, 3000)
// })

// Promise.race([p1, p2, p3]).then(result => {
//     console.log(result);
// })
//     .catch(function (err) {
//         console.error(err);

//     })








// 4: Promise.any()

// Promise.any() is a little similar to the Promise.race() like there is again race that which promise settled first.But tha main and huge difference is that it will return first successful or resovled promise.In Promise.race() it returns first settled promise mean whether it is resolved or rejected,it just return first resolved promise but the difference in Promise.any() is that it return first resolved promise.For example there are three promises Promise.any([p1,p2,p3]) and they take different time to finish like p1 take 3s ,p2 takes 1s and p3 takes 3s.Now it will check for first resolve promise.As per least time p2 should be the answer but let suppose the p2 is a rejected promise ,so now it will ignore it and go to other first successful or resolve promise so now the next least time taken promise is p3 so now if p3 is a resolved promise than it will return the p3 and ignore all others like Promise.race() ignore others...But a little thing to note is that what if all promises are rejected?So now the Promise.any() will return the array with the array of all promises like [err1.err2,err3].





const p1 = new Promise((resolve, reject) => {

    setTimeout(() => {
        // resolve('P1 Success')
        reject('P1 Fails')
    }, 1000)
})
const p2 = new Promise((resolve, reject) => {

    setTimeout(() => {
        // resolve('P2 Success')
        reject('P2 Failed')
    }, 2000)
})
const p3 = new Promise((resolve, reject) => {

    setTimeout(() => {

        // resolve('P3 Success')
        reject('P3 Fails')
    }, 3000)
})

Promise.any([p1, p2, p3]).then(result => {
    console.log(result);
})
.catch(function(err){
    // let err_3=new Error('All Promises are Rejected')

    console.error(err);
    console.log(err.errors);
    
    
})
