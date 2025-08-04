/* Write a function processData(arr, callback) that:

Takes an array of numbers and a callback.

Inside the function, it should:

Filter out all even numbers.

For each even number, send it to the callback function.

The callback function will format and print it as:

Even number: 4 */

function processData(arr, callback){
    arr.filter(a=>{if(a%2==0){
        callback(a)

    }})
}
const arr=[5,3,4,6,7,8]
outer=[];
processData(arr,(num)=>outer.push(num))
console.log(outer);
