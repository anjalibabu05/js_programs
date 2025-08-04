function outer(){
    console.log("outer");
    let name1="Anjaly"
    function inner(){
        console.log("Inner");
        console.log(`my name is ${name1}`);
        
        
    }
    inner()
    
}
outer();