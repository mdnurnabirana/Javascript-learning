// =========================
// JavaScript Array Basics
// =========================

// Define arrays
const numbers = [1, 2, 3, 4, 5];
const fruits = ["apple", "banana", "mango"];
const mixed = [1, "hello", true, { name: "JS" }];

// Access elements
console.log(numbers[0]); // 1
console.log(fruits[2]); // mango

// Check if array
console.log(Array.isArray(numbers)); // true
console.log(Array.isArray("hello")); // false

// Array length
console.log("Length:", numbers.length);

// =========================
// Array Methods
// =========================

// push -> add to end
numbers.push(6);
console.log("After push:", numbers);

// pop -> remove last
numbers.pop();
console.log("After pop:", numbers);

// unshift -> add to start
numbers.unshift(0);
console.log("After unshift:", numbers);

// shift -> remove from start
numbers.shift();
console.log("After shift:", numbers);

// includes -> check existence
console.log(numbers.includes(3)); // true
console.log(numbers.includes(10)); // false

// indexOf -> find index
console.log("Index of 3:", numbers.indexOf(3));

// find -> find first matching element
const found = numbers.find(n => n > 3);
console.log("Find > 3:", found);

// findIndex -> index of first match
const foundIndex = numbers.findIndex(n => n > 3);
console.log("FindIndex > 3:", foundIndex);

// filter -> return all matching
const filtered = numbers.filter(n => n % 2 === 0);
console.log("Even numbers:", filtered);

// map -> transform values
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// forEach -> iterate
numbers.forEach((n, i) => console.log(`Index ${i}:`, n));

// reduce -> accumulate
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Sum:", sum);

// some -> at least one matches
console.log("Some > 4:", numbers.some(n => n > 4));

// every -> all must match
console.log("Every > 0:", numbers.every(n => n > 0));

// slice -> copy part of array (non-mutating)
const sliced = numbers.slice(1, 3);
console.log("Slice 1-3:", sliced);

// splice -> remove/insert (mutating)
const spliced = numbers.splice(2, 1, 99);
console.log("Spliced:", spliced, "New array:", numbers);

// concat -> merge arrays
const moreNums = [7, 8, 9];
const merged = numbers.concat(moreNums);
console.log("Concat:", merged);

// spread operator
const spreaded = [...numbers, ...moreNums];
console.log("Spread:", spreaded);

// join -> array to string
console.log("Joined:", fruits.join(", "));

// reverse
console.log("Reversed:", [...numbers].reverse());

// sort
const unsorted = [3, 1, 4, 2];
unsorted.sort((a, b) => a - b);
console.log("Sorted:", unsorted);

// flat
const nested = [1, [2, [3, 4]]];
console.log("Flat:", nested.flat(2));

// fill -> replace values
const filled = [1, 2, 3, 4].fill(0, 1, 3);
console.log("Fill (1-3 with 0):", filled);

// copyWithin -> copy part of array within itself
const copyArr = [1, 2, 3, 4, 5];
copyArr.copyWithin(0, 3); 
console.log("CopyWithin:", copyArr);

// Array.from -> create from iterable
const fromStr = Array.from("hello");
console.log("Array.from:", fromStr);

// =========================
// Looping Arrays
// =========================

// Classic for loop
for (let i = 0; i < fruits.length; i++) {
  console.log("For loop:", fruits[i]);
}

// for...of loop
for (let fruit of fruits) {
  console.log("For...of:", fruit);
}

// for...in loop (indexes)
for (let index in fruits) {
  console.log("For...in:", index, fruits[index]);
}

// Array iterator (entries)
const iterator = fruits.entries();
for (let [index, value] of iterator) {
  console.log("Iterator:", index, value);
}

// keys -> indexes
for (let key of fruits.keys()) {
  console.log("Keys:", key);
}

// values -> values
for (let value of fruits.values()) {
  console.log("Values:", value);
}

// map loop (transform)
const upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log("Uppercase fruits:", upperFruits);

// flatMap -> map + flatten one level
const flatMapped = [1, 2, 3].flatMap(n => [n, n * 2]);
console.log("FlatMap:", flatMapped); // [1, 2, 2, 4, 3, 6]

// at -> access with positive/negative index
console.log("At(0):", numbers.at(0));   // first element
console.log("At(-1):", numbers.at(-1)); // last element

// Array.of -> create array from arguments
const arrOf = Array.of(10, 20, 30);
console.log("Array.of:", arrOf); // [10, 20, 30]