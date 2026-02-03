const numbers1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = numbers1.filter((number) => number % 2 === 0);

console.log(evenNumbers);

const people1 = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 15 },
  { name: "David", age: 30 },
];

const adults = people1.filter((person) => person.age > 18);

console.log(adults);

const products1 = [
  { name: "Laptop", inStock: true },
  { name: "Phone", inStock: false },
  { name: "Tablet", inStock: true },
  { name: "Monitor", inStock: false },
];

const available = products1.filter((available) => available.inStock === true);

console.log(available);

const cities1 = [
  { name: "City A", population: 500000 },
  { name: "City B", population: 1500000 },
  { name: "City C", population: 800000 },
  { name: "City D", population: 2500000 },
];

const towns = cities1.filter((people) => people.population < 1000000);
console.log(towns);

const words1 = ["apple", "cat", "banana", "dog", "elephant"];

const words = words1.filter((word) => word.length < 5);
console.log(words);

const numbers2 = [5, 3, 8, 1, 2, 7];

const number = numbers2.sort();
console.log(number);

const fruits = ["banana", "apple", "cherry", "date"];

const fruit = fruits.sort();
console.log(fruit);

const people2 = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 20 },
  { name: "David", age: 35 },
];

const agesorted = people2.sort((a, b) => b.age - a.age);
console.log(agesorted);

const products2 = [
  { name: "Laptop", price: 800 },
  { name: "Phone", price: 500 },
  { name: "Tablet", price: 300 },
  { name: "Monitor", price: 200 },
];

const prices = products2.sort((a, b) => a.price - b.price);
console.log(prices);

const books1 = [
  { title: "The Great Gatsby" },
  { title: "Moby Dick" },
  { title: "To Kill a Mockingbird" },
  { title: "1984" },
];

const sortedtitles = books1.sort((a, b) => {
  if (a.title < b.title) return -1;
  if (a.title > b.title) return 1;
});
console.log(sortedtitles);

const numbers3 = [1, 2, 3, 4, 5];
const squared = numbers3.map((num) => num ** 2);

console.log(squared);

const words2 = ["apple", "banana", "cherry", "date"];

const letters = words2.map((word) => word.length);
console.log(letters);

const people3 = [
  { name: "Alice" },
  { name: "Bob" },
  { name: "Charlie" },
  { name: "David" },
];

const Capletter = people3.map((cap) => cap.name.toUpperCase());
console.log(Capletter);

const products3 = [
  { name: "Laptop", price: 800 },
  { name: "Phone", price: 500 },
  { name: "Tablet", price: 300 },
  { name: "Monitor", price: 200 },
];

const newprice = products3.map((discount) => discount.price * 0.9);
console.log(newprice);

const words3 = ["apple", "banana", "cherry", "date"];

const firstletter = words3.map((fruit) => fruit[0]);
console.log(firstletter);

const numbers4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const odd = numbers4
  .filter((number) => number % 2 !== 0)
  .map((num) => num ** 2);
console.log(odd);

const products4 = [
  { name: "Laptop", price: 800 },
  { name: "Phone", price: 500 },
  { name: "Tablet", price: 300 },
  { name: "Monitor", price: 200 },
];
const products = products4
  .sort((a, b) => b.price - a.price)
  .map((title) => title.name);
console.log(products);

const people4 = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 15 },
  { name: "David", age: 30 },
  { name: "Eve", age: 20 },
];

const humannames = people4
  .filter((num) => num.age > 20)
  .sort((a, b) => a.age - b.age)
  .map((person) => person.name);
console.log(humannames);

const books2 = [
  { title: "The Great Gatsby" },
  { title: "Moby Dick" },
  { title: "To Kill a Mockingbird" },
  { title: "1984" },
];

const books = books2
  .sort((a, b) => {
    if (a.title < b.title) return -1;
    if (a.title > b.title) return 1;
  })
  .filter((book) => book.title.startsWith("T"))
  .map((booktitle) => booktitle.title.toUpperCase());
console.log(books);

const cities2 = [
  { name: "City A", population: 500000 },
  { name: "City B", population: 1500000 },
  { name: "City C", population: 800000 },
  { name: "City D", population: 2500000 },
];

const city = cities2
  .filter((num) => num.population > 1000000)
  .sort((a, b) => b.population - a.population)
  .map((city) => city.name);
console.log(city);

const people3 = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 20 },
  { name: "David", age: 35 },
];
const check = people3.every((adult) => adult.age > 18);
console.log(check);

const numbers4 = [2, 4, 6, 8, 10];

const even = numbers4.every((num) => num % 2 === 0);
console.log(even);

const fruits1 = ["apple", "banana", "cherry", "date"];

const fruits = fruits1.some((fruits) => fruits.startsWith("a"));
console.log(fruits);

const people2 = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 17 },
  { name: "Charlie", age: 20 },
  { name: "David", age: 35 },
];

const teenager = people2.some((human) => human.age < 18);
console.log(teenager);

const words1 = ["apple", "banana", "cherry", "mango"];

const word = words1.reduce((sweet, fruit) => {
  return sweet + "-" + fruit;
});
console.log(word);

const sales = [
  { product: "Laptop", amount: 1000 },
  { product: "Phone", amount: 500 },
  { product: "Tablet", amount: 800 },
];

const totalsales = sales.reduce((total, price) => {
  return total + price.amount;
}, 0);
console.log(totalsales);

const sales = [
  { product: "Laptop", amount: 10, price: 100 },
  { product: "Phone", amount: 50, price: 100 },
  { product: "Tablet", amount: 80, price: 10 },
];

const income = sales.reduce((total, sales) => {
  return total + sales.amount * sales.price;
}, 0);
console.log(income);
