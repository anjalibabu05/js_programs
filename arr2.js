var twoSum = function(nums, target) {
    output=[]
    for(let i=0;i<nums.length;i++){
        for(let j=i+1;j<nums.length;j++){
            if(nums[i]+nums[j]==target){
                output.push(i,j)
            }
        }
    }
    return output
};

var nums=[2,7,11,4,15,5];
var target=9;
console.log(twoSum(nums,target));