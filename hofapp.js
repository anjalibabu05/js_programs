// 1. E-commerce Cart Total (using reduce)
// You have a shopping cart with items. Calculate the total price.
const cart = [
  { name: "Shoes", price: 1200, quantity: 2, category: "Fashion" },
  { name: "Bag", price: 800, quantity: 1, category: "Fashion" },
  { name: "Watch", price: 1500, quantity: 1, category: "Accessories" },
  { name: "Headphones", price: 2000, quantity: 3, category: "Electronics" },
];
console.log("****************Total price of items****************");

 console.log(`Total price of all the items in the cart is:${cart.reduce((acc,curr)=>acc=acc+(curr.price*curr.quantity),0)}`);

 console.log("****************Total items****************");

 console.log(`total no of items in the cart is:${cart.reduce((acc,curr)=>acc+=curr.quantity,0)}`);

 console.log("****************3. Find Most Expensive Item****************");
 const item=cart.reduce((acc,curr)=>curr.price>acc.price? curr:acc,cart[0])

console.log(`Most Expensive Item:${item.name}:${item.price}`)


