// Problem 5: Function that returns another function
// Write a function greeting(name) that returns another function. The inner function should print
// console.log("Hi, " + name);

function  greeting(name){
    return function inner(){
        console.log("Hi, " + name);
        
    }
}
const greetwell=greeting("Anjaly")
greetwell();
