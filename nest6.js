function adder(){
    let count=0;
    return function subadder(){
        count++
       console.log( count);
       
    }
}
const result=adder();
result();
result();
result();
