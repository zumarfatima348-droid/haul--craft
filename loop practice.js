const courses = [
  {id:1, name:"Dispatching Basics", price:5000},
  {id:2, name:"Load Booking", price:8000},
  {id:3, name:"Freight Operations", price:12000}
];

console.log("--- 1. for Loop ---");
for (let i = 0; i < courses.length; i++) {
  console.log(courses[i].name);
}

console.log("--- 2. forEach Loop ---");
courses.forEach(function(c) {
  console.log(c.name + " - PKR " + c.price);
});

console.log("--- 3. map Loop ---");
let prices = courses.map(function(c) {
  return c.price;
});
console.log(prices);

console.log("--- 4. filter Loop ---");
let cheap = courses.filter(function(c) {
  return c.price < 10000;
});
console.log(cheap);

console.log("--- 5. find Loop ---");
let found = courses.find(function(c) {
  return c.id === 2;
});
console.log(found);

console.log("--- 6. while Loop ---");
let j = 0;
while (j < courses.length) {
  console.log(courses[j].name);
  j++;
}