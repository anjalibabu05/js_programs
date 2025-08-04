// Write a function display that:
// Takes two numbers and a callback function

// Adds the numbers and sends the result to the callback

function display(a,b,callback){
    const result=a+b;
    callback(result)
}
display(5,7,(sum)=>console.log("The result is:", sum))
