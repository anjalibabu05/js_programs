var twoSum = function(nums, target) {
    var result=[];
    for(let i=0;i<=nums.length;i++){
        if(nums[i]+nums[i+1]==target){
            result.push(i,i+1);
            break;
        }
        else{
            console.log("wrong input");
            
        }

    }
    console.log(result)
    
};

const prompt = require('prompt-sync')({ sigint: true });
var nums=[];
var elements=parseInt(prompt("Enter the elements the in th array"));
for(let j=0;j<elements;j++){
    parseInt(prompt(`Enter the element in the ${j}th position`));
    nums.push(j);
}
console.log(`The array is ${nums}`);

var number=parseInt(prompt("Enter the sum of any two numbers in the giver array"));

twoSum(nums,number)

