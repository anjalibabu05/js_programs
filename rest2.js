// 2. Custom logging function
function logMessages(level,...messages){
    for(let item of messages){
        console.log(`[${level.toUpperCase()}] ${messages}`);
        
    }
}
logMessages("info", "Server started", "Listening on port 3000");