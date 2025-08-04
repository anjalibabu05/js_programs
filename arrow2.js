/*2. Write an arrow function that takes two numbers and returns their product.
Expected:

multiply(3, 4); // Output: 12 */

const multiply=(a,...b)=>{ 
    console.log(b);
    console.log(...b);
    
    
    for(let num of b){
        console.log(a*num);
        
    }
}
   


multiply(3,4,8,9,78,0,554);