console.log("**************Sum of numbers**************");

const nums = [1, 2, 3, 4];
const res=nums.reduce((acc,curr)=>acc+curr,0);
console.log(`Sum of numbers [${nums}]:${res}`);

console.log("**************Product of numbers**************");

const prod=nums.reduce((acc1,curr1)=>acc1*curr1,1);
console.log(`Product of numbers [${nums}]:${prod}`);

console.log("**************Count frequency of items**************");

const letters = ['a', 'b', 'a'];
const count=letters.reduce((acc,char)=>{
    acc[char]=(acc[char] || 0)+1;
    return acc;
},{})
console.log(count);

console.log("**************Print the maximum of numbers**************");
const arr = [5, 3, 9, 2];
const reso=arr.reduce((acc,curr)=>curr>acc?curr:acc,arr[0])
console.log(`maximum of numbers in [${arr}] is:${reso}`);

console.log("**************Flaten array**************");

const nested = [[1, 2], [3, 4]];
console.log(`The array before changing to one dimention is:${nested}`);

const flat=nested.reduce((acc,curr)=>acc.concat(curr),[])
console.log(flat);

console.log("**************Concat strings**************");


const chars = ['H', 'e', 'l', 'l', 'o'];
let str=chars.reduce((str2,letter)=>str2.concat(letter),"")
console.log(str);

// Group students by pass/fail
console.log("**************Group students by pass/fail**************");


const students = [
  { name: "Anu", marks: 45 },
  { name: "Binu", marks: 28 },
  { name: "Cinu", marks: 67 }
];

const result=students.reduce((acc,stu)=>{
    const key=stu.marks>40?'passed':'failed';
    acc[key].push(stu.name)
    return acc
},{passed:[],failed:[]})
console.log(result);



