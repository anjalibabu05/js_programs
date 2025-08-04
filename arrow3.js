// . Write an arrow function to return only even numbers from an array.
// getEvens([1, 2, 3, 4, 5]); // Output: [2, 4]

out=[];
const fn=(evens)=>{
    for(let num of evens){
        if(num%2==0){
            out.push(num)
        }
    }
    
}
evens=[1, 2, 3, 4, 5];

fn(evens);
console.log(out);
