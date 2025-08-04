// Create a function processWord(word) 
// which contains a nested function countChars() that returns the number of characters in the word.

function processWord(word) {
    function countChars(){
        console.log(`No of characters in the word ${word} is ${word.length}`);
        
    }
    countChars()
}
processWord("Vaisakh")