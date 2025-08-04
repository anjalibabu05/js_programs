// Function that accepts any number of arguments

function greetAll(...names){
    for(let na of names){
        console.log(`Hello ${na}`);
        
    }
}
greetAll("Anjaly","Vaisakh","Sajin","Maria","Nayana","Karthu","Uthammaaa")