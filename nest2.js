// Create an outer() function that accepts two numbers.
//  Inside it, write a nested multiply() function that returns the product of those two numbers.
// Call outer(4, 5) → should return 20.

function outer(a,b){;
  
    console.log("This is outer function");
    function multiply(){
        console.log(a*b);
}
multiply()
}
outer(3,5)