# 🔹 What is Array?

A **JavaScript Array** is a specialized object for holding multiple values in a single variable.
- Arrays maintain an **ordered** sequence (indices start at `0`).
- They can contain **any type of data**: numbers, strings, objects, booleans, functions, or even other arrays.
- Arrays are **dynamic**—they can expand or contract as needed.

```js
const numbers = [1, 2, 3, 4, 5];
const fruits = ["apple", "banana", "mango"];
const mixed = [1, "hello", true, { name: "JS" }, [6, 7]];
```

---

## 🔹 Accessing Elements in Arrays

Access elements using their **index** (starting from `0`). For negative indices, use the `at()` method.

```js
console.log(numbers[0]);   // 1
console.log(fruits[2]);    // mango
console.log(numbers.at(-1)); // 5 (last element)

---

## 🔹 Determining if a Value is an Array

Check if a variable is an array with `Array.isArray()`.

```js
console.log(Array.isArray(numbers)); // true
console.log(Array.isArray("hello")); // false
```

---

## 🔹 Array Length

The `length` property gives the total number of elements. You can also use it to resize the array.

```js
console.log(numbers.length); // 5
numbers.length = 3;         // truncates to [1, 2, 3]
```

---

## 🔹 Essential Array Methods

### 👉 Adding and Removing Elements

Modify arrays by adding or removing items.

```js
numbers.push(6, 7);      // add 6, 7 to end: [1, 2, 3, 6, 7]
numbers.pop();           // remove last: [1, 2, 3, 6]
numbers.unshift(0);      // add 0 to start: [0, 1, 2, 3, 6]
numbers.shift();         // remove first: [1, 2, 3, 6]
```

### 👉 Searching and Finding Elements

Locate elements or their positions.

```js
numbers.includes(3);       // true
numbers.indexOf(3);        // 2
numbers.find(n => n > 3);  // 6 (first element > 3)
numbers.findIndex(n => n > 3); // 3 (index of first element > 3)
```

### 👉 Iterating and Transforming

Loop through or transform array contents.

```js
numbers.forEach(n => console.log(n));       // logs each number
numbers.map(n => n * 2);                    // [2, 4, 6, 12]
numbers.filter(n => n % 2 === 0);           // [2, 6] (even numbers)
numbers.reduce((sum, n) => sum + n, 0);     // 12 (sum of elements)
numbers.some(n => n > 4);                   // true (at least one > 4)
numbers.every(n => n > 0);                  // true (all > 0)
```

### 👉 Copying, Slicing, and Merging Arrays

Create copies or combine arrays.

```js
numbers.slice(1, 3);        // [2, 3] (non-mutating)
numbers.splice(2, 1, 99);   // [1, 2, 99, 6] (mutating, replaces at index 2)
numbers.concat([7, 8]);     // [1, 2, 99, 6, 7, 8]
[...numbers, 7, 8];         // [1, 2, 99, 6, 7, 8] (spread operator)
```

### 👉 Sorting and Reversing Arrays

Change the order of elements.

```js
[3, 1, 4, 2].sort((a, b) => a - b); // [1, 2, 3, 4] (ascending)
[1, 2, 3].reverse();                 // [3, 2, 1]
```

### 👉 Flattening Nested Arrays

Work with arrays containing arrays.

```js
[1, [2, [3, 4]]].flat(2);           // [1, 2, 3, 4]
[1, 2, 3].flatMap(n => [n, n * 2]);  // [1, 2, 2, 4, 3, 6]
```

### 👉 Converting Arrays to Strings

Transform arrays into string representations.

```js
["apple", "banana"].join(", "); // "apple, banana"
[1, 2, 3].toString();          // "1,2,3"
```

### 👉 Filling and Copying Array Segments

Modify or duplicate parts of arrays.

```js
[1, 2, 3, 4].fill(0, 1, 3); // [1, 0, 0, 4]
[1, 2, 3, 4, 5].copyWithin(0, 3); // [4, 5, 3, 4, 5]
```

### 👉 Creating Arrays

Various ways to create arrays.

```js
Array.from("hello"); // ["h", "e", "l", "l", "o"]
Array.of(10, 20, 30); // [10, 20, 30]
new Array(3).fill(0); // [0, 0, 0]
```

---

## 🔹 Looping Over Arrays

### 1. Classic `for` Loop

```js
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
```

### 2. `for...of` Loop (Values)

```js
for (let fruit of fruits) {
    console.log(fruit);
}
```

### 3. `for...in` Loop (Indices)

```js
for (let index in fruits) {
    console.log(index, fruits[index]);
}
```

### 4. Using Iterators

```js
for (let [index, value] of fruits.entries()) {
    console.log(index, value);
}
for (let key of fruits.keys()) {
    console.log(key); // indices
}
for (let value of fruits.values()) {
    console.log(value); // elements
}
```



## 🔹 Array Methods Cheat Sheet

| Method            | Description                                      | Example                                      |
|-------------------|--------------------------------------------------|----------------------------------------------|
| `push()`          | Add elements to end                              | `[1, 2].push(3) → [1, 2, 3]`               |
| `pop()`           | Remove last element                              | `[1, 2, 3].pop() → [1, 2]`                 |
| `unshift()`       | Add elements to start                            | `[1, 2].unshift(0) → [0, 1, 2]`            |
| `shift()`         | Remove first element                             | `[1, 2, 3].shift() → [2, 3]`               |
| `includes()`      | Check if element exists                          | `[1, 2, 3].includes(2) → true`             |
| `indexOf()`       | Find index of element                            | `[1, 2, 3].indexOf(2) → 1`                |
| `find()`          | Find first element matching condition           | `[1, 2, 3].find(n => n > 2) → 3`          |
| `findIndex()`     | Find index of first element matching condition  | `[1, 2, 3].findIndex(n => n > 2) → 2`     |
| `forEach()`       | Execute function for each element                | `[1, 2].forEach(n => console.log(n))`      |
| `map()`           | Create new array from results                   | `[1, 2].map(n => n * 2) → [2, 4]`         |
| `filter()`        | Create array with elements passing test         | `[1, 2, 3].filter(n => n % 2 === 0) → [2]`|
| `reduce()`        | Reduce array to single value                    | `[1, 2, 3].reduce((a, b) => a + b, 0) → 6`|
| `some()`          | Check if any element passes test                | `[1, 2, 3].some(n => n > 2) → true`       |
| `every()`         | Check if all elements pass test                 | `[1, 2, 3].every(n => n > 0) → true`      |
| `slice()`         | Extract portion of array                        | `[1, 2, 3].slice(1, 2) → [2]`             |
| `splice()`        | Remove/insert elements                          | `[1, 2, 3].splice(1, 1, 9) → [1, 9, 3]`  |
| `concat()`        | Merge arrays                                    | `[1, 2].concat([3]) → [1, 2, 3]`          |
| `sort()`          | Sort array                                      | `[3, 1, 2].sort((a, b) => a - b) → [1, 2, 3]` |
| `reverse()`       | Reverse array                                   | `[1, 2, 3].reverse() → [3, 2, 1]`         |
| `flat()`          | Flatten nested arrays                           | `[1, [2, 3]].flat() → [1, 2, 3]`          |
| `flatMap()`       | Map and flatten result                          | `[1, 2].flatMap(n => [n, n * 2]) → [1, 2, 2, 4]` |
| `join()`          | Join elements into string                       | `["a", "b"].join(", ") → "a, b"`          |
| `toString()`      | Convert array to string                         | `[1, 2].toString() → "1,2"`               |
| `fill()`          | Fill array with value                           | `[1, 2, 3].fill(0, 1, 2) → [1, 0, 3]`    |
| `copyWithin()`    | Copy part of array within itself                | `[1, 2, 3, 4].copyWithin(0, 2) → [3, 4, 3, 4]` |
| `Array.from()`    | Create array from iterable                      | `Array.from("hi") → ["h", "i"]`           |
| `Array.of()`      | Create array from arguments                     | `Array.of(1, 2) → [1, 2]`                |
| `at()`            | Access element with positive/negative index     | `[1, 2, 3].at(-1) → 3`                   |
