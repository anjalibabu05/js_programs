// [id,name, designation,location, salary,experience]

employee = [
    [1000, 'Neel', 'developer', 'kochi', 25000, 3],
    [1001, 'Max', 'tester', 'TVM', 15000, 2],
    [1002, 'Maxwell', 'QA', 'kochi', 35000, 4],
    [1003, 'Vyom', 'QA', 'kochi', 45000, 5],
    [1004, 'Laisha', 'tester', 'TVM', 55000, 7],
    [1005, 'Aahan', 'developer', 'TVM', 15000, 1],
    [1006, 'Aahil', 'QA', 'kochi', 20000, 2],
    [1007, 'Shayan', 'developer', 'kochi', 30000, 3],
    [1008, 'Nihaan', 'developer', 'TVM', 25000, 3],
]
// find employee with highest salry
console.log("*************************Employee with highest salary ***************************");

const highest=employee.reduce((a,b)=>a[4]>b[4]?a:b);
console.log(`Highest salaried person is ${highest[1]} with salary is ${highest[4]}`);

// find employee with least salary

console.log("*************************Employee with Least salary ***************************");
const lowest=employee.reduce((a,b)=>a[4]<b[4]?a:b);
console.log(`Lowest salaried person is ${lowest[1]} with salary ${lowest[4]}`);
const lowest2=employee.reduceRight((a,b)=>a[4]<b[4]?a:b);

console.log(`Lowest salaried person is ${lowest2[1]} with salary ${lowest2[4]}`);

// find total salary
console.log("*************************Total salary ***************************");
const total=employee.map(a=>a[4]).reduce((a,b)=>a+b);
console.log(`Total salary is ${total}`);
// 1. Print all Employee Name
console.log("*************************Employee Name ***************************");
employee.forEach(a=>console.log(a[1])
)
// 2. print Total number of employees
console.log("*************************Total number of Employees ***************************");
console.log(`Total number of employee in this company is ${employee.length}`);
// print the developer employee details
console.log("************************* Employees with develepor Designation***************************");

employee.filter(a=>a[2]=="developer").forEach(a=>console.log(a[1])

);

// 4. print employee whose salary > 30000 :filter
console.log("************************* Employees with salary greater than 30000***************************");

employee.filter(person=>person[4]>30000).forEach(emp=>console.log(emp[1])
)
// 5. print details of employee Laisha
console.log("************************* Details of Laisha***************************");
console.log(employee.filter(emp=>emp[1]=="Laisha"));

// 6. Sort employee based on their salary in decending order

employee.map(a=>a[4]).sort((a,b)=>b-a).forEach(a=>console.log(a)
);
// 7. sort employee based on their experience in ascending order
employee.sort((a,b)=>a[5]-b[5]).forEach(emp=>console.log(`person:${emp[1]}, Experience:${emp[5]}`)
)





