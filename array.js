var findElement=function(nums,n){
    let map=new Map();
    for(let i=0;i<nums.length;i++){
        let compliment=n-nums[i];
        if(map.has(compliment)){
            return [map.get(compliment),i]
        }
        map.set(nums[i],i)
      console.log(map);
    }
    
}


var nums = [2,7,11,15];
var target = 9;
console.log(findElement(nums,target));

// var nums=[3,2,4];
// var target=6;

// console.log(findElement(nums,target));

// var nums=[3,3];
// var  target=6;

// console.log(findElement(nums,target));


