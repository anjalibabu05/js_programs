// Create a function makeAdder(x) that returns another function. 
// The returned function should take a number y and return x + y.

function makeAdder(x){
    return function inner(y){
        console.log(x+y);
        
    }
}
const outer=makeAdder(5);
outer(7);
