function greet(name,callback){
    console.log(`hi ${name}`);
    callback();
    
}
greet("Anjaly",saybye);

function saybye() {
    console.log("bye");
    
    
}