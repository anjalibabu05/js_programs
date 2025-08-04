var twoSum = function(nums, target) {
    var result=[]
    for(let i=0;i<=nums.length;i++){
        if(nums[i]+nums[i+1]==target){
            result.push(i,i+1);
            break;
        }

    }
    console.log(result)
    
};
const prompt = require('prompt-sync')({ sigint: true });
var number=parseInt(prompt("Enter the sum of any two numbers in the giver array"));

var nums=[2,7,11,15];
twoSum(nums,number)
