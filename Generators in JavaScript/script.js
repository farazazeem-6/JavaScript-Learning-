// Generators in JavaScript:

// Generators are the functions and there functionality is same like iterators.As in iterators we can loop over an array or a string but the feature of iterator is that we have full control over our loop that we can print only first or only last or any index of loop or if we want to print first index and then run our other working code and after that we again want to print the value of that loop like now second value ,so we can do these such of things using iterators.

// Same is generators work.In generators function we have our full control over the function like we can print just the first line of code of the function or last or any line of code.Just same like iterators that have controls over in iteartions.Here below is the example to understand the code more clearly.

// Normal function
// function test() {
//     console.log(1);
//     console.log(2);
//     console.log(3);
//     console.log(4);
// }
// test();

// In this normal function when we call the function than all the values will run together.But in generator function the process is diffirent

// Note:Generator function syntax is same like normal function but just a little difference is that there come an * at the start of function name or end of funtion keyword like this : function* or function *test(){}.And there is a special keyword yield that is use to stop or can say pause the function.Now if we want to print just the first line of code of our function than we can add a yield after that so now the function will stop there until we again run the function.

function* test() {
    console.log(1);
    yield ('Yield No 1')
    console.log(2);
    console.log(3);
    yield ('Yield No 2')
    console.log(4);
}
let g = test()
console.log(g.next());
console.log(g.next());
console.log(g.next());

// Now at every yeild there become a break point and the function execution will stop there until we again run the function.And the yeild will also return as the object which have 2 things ,value and done as same case there was in iterators.When there is no more line of code in the function than it will return done:true same as iterator.

