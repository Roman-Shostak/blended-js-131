//TODO Завдання 1:
// Створіть масив styles з елементами 'jazz' і 'blues'
// Додайте до кінця масиву елемент 'rock-n-roll' за допомогою відповідного методу масивів
// Знайдіть елемент 'blues' у масиві та замініть його на 'classic', використовуючи JavaScript-код

// Напишіть функцію logItems(array), яка приймає масив як аргумент
// і виводить у консоль кожен його елемент у форматі:
// "<номер елемента> - <значення елемента>".
// Використайте цикл for для перебору елементів масиву.
// Нумерація елементів повинна починатися з 1 (а не з 0).

//? Виконання
// const styles = ['jazz', 'blues'];
// styles.push('rock-n-roll');
// console.log(styles);

// // ? Варіанти рішення
// // styles[styles.indexOf('blues')] = 'classic';
// const index = styles.indexOf('blues');
// styles[index] = 'classic';
// console.log(styles);

// styles.splice(index, 1, 'classic');
// console.log(styles);

// function logItems(array) {
//   for (let i = 0; i < array.length; i += 1) {
//     console.log(`${i + 1} - ${array[i]}`);
//   }
// }

// logItems(['jazz', 'blues', 'classic', 'rock-n-roll']);

//! END

//TODO Завдання 2:
// Напишіть функцію checkLogin(array), яка:
// Приймає масив логінів як аргумент.
// Запитує ім'я користувача через prompt.
// Перевіряє, чи є введене ім'я у переданому масиві.
// Якщо ім'я є в масиві – виводить повідомлення через alert: "Welcome, <name>!"
// Якщо ім'я відсутнє – виводить повідомлення: "User not found".

//? Виконання:
// const logins = ['Peter', 'John', 'Igor', 'Sasha'];

// const checkLogin = function (array = logins) {
//   const userName = prompt('Введіть логін');

//   if (!userName) {
//     return alert('Not correct input value.');
//   }

//   logins.includes(userName) ? alert(`Welcome ${userName}`) : alert('User not found');
// };

// checkLogin();

//!END

//TODO Завдання 3:
// Напишіть функцію caclculateAverage(),
// яка приймає довільну кількість
// аргументів і повертає їхнє середнє значення.
// Додайте перевірку, що аргументи - це числа.

//? Виконання
// function caclculateAverage(...args) {
//   let total = 0;
//   let totalNumber = 0;
//   for (const arg of args) {
//     if (typeof arg === 'number') {
//       total += arg;
//       totalNumber += 1;
//     }
//   }

//   return total / totalNumber;
// }

// console.log(caclculateAverage(5, 10, 'Hello'));

//!END

//TODO Завдання 4:
// Напишіть функцію, яка сумуватиме сусідні числа
// і пушитиме їх в новий масив.

// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

// уточнення: складати необхідно перше число з другим, потім друге - з третім,
// третє - з четвертим і так до кінця.
// В результаті функція має повертати масив [33, 45, 39, 17, 25, 27, 29].

//? Виконання:
// const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

// function sumNumbers(arr) {
//   const newArr = [];
//   for (let i = 0; i < arr.length - 1; i++) {
//     newArr.push(arr[i] + arr[i + 1]);
//   }
//   return newArr;
// }

// console.log(sumNumbers(someArr)); //[33, 45, 39, 17, 25, 27, 29]

//! END

//TODO Завдання 5:
// Напишіть функцію findSmallestNumber(numbers),
// яка шукає найменше число в масиві.
// Додайте перевірку, що функція отримує саме масив, і
// якщо функція отримує масив - поверніть з функції найменше число,
// в іншому випадку - поверніть 'Sory, it is not an array!'.

// const numbers = [2, 5, 35, 56, 12, 24, 7, 80, 3];

//? Виконання:
// const numbers = [2, 5, 35, 56, 12, 24, 7, 80, 3];
// function findSmallestNumber(numbers) {
//   if (!Array.isArray(numbers)) {
//     return 'Sory, it is not an array!';
//   }
//   let smallestNumber = numbers[0];
//   // return Math.min(...numbers);
//   for (const number of numbers) {
//     if (smallestNumber > number) {
//       smallestNumber = number;
//     }
//   }

//   return smallestNumber;
// }

// console.log(findSmallestNumber(numbers));

//! END

//TODO Завдання 6:
// Напишіть функцію findLongestWord(string), яка
// приймає довільний рядок, що складається лише зі слів, розділених
// пробілами (параметр string), і повертатиме найдовше слово у реченні.

// Скористайтесь цим прикладом виклику функції для перевірки її роботи:
// console.log(findLongestWord("London is the capital of Great Britain")); // 'capital'

//? Виконання:
// function findLongestWord(string) {
//   let longestWord = '';
//   let currentWord = '';

//   for (const char of string) {
//     if (char !== ' ') {
//       currentWord += char;
//     } else {
//       if (currentWord.length > longestWord.length) {
//         longestWord = currentWord;
//       }
//       currentWord = '';
//     }
//   }

//   if (currentWord.length > longestWord.length) {
//     longestWord = currentWord;
//   }

//   return longestWord;

// const words = string.split(' ');
// let longestWord = '';

// for (const word of words) {
//   if (word.length > longestWord.length) {
//     longestWord = word;
//   }
// }

// return longestWord;
// }

// console.log(findLongestWord('London is the capital of Great Britainddd')); // 'capital'

//! END

//TODO Завдання 7:
// Напишіть скрипт, який для об'єкту user, послідовно:
// 1 - додасть поле mood зі значенням 'happy',
// 2 - замінить hobby на 'skydiving',
// 3 - замінить значення premium на false,
// 4 - виведе зміст об'єкта user у форматі
// '<ключ>:<значення>' використовуя Object.keys() та for...of

// const user = {
//     name: "John",
//     age: 20,
//     hobby: "tenis",
//     premium: true,
//   };

//? Виконання:
// const user = {
//   name: 'John',
//   age: 20,
//   hobby: 'tenis',
//   premium: true,
// };

// user.mood = 'happy';
// user.hobby = 'skydiving';
// user.premium = false;

// const userKeys = Object.keys(user);
// for (const userKey of userKeys) {
//   console.log(`${userKey}:${user[userKey]}`);
// }
//!
// user.premium; // false
// user['premium']; // false
//! END

//TODO Завдання 8:
// Є об'єкт, в якому зберігаються зарплати команди
// Напишіть код для додавання усіх зарплат та
// збережіть його результат в змінній sum.
// Якщо об'єкт salaries пустий, то результат має бути 0

// const salaries = {
//     Mango: 100,
//     Poly: 160,
//     Ajax: 1470,
//   };

//? Виконання:
// const salaries = {
//   Mango: 100,
//   Poly: 160,
//   Ajax: 1470,
// };

// function calculateTotalSalary(obj) {
//   const values = Object.values(obj);
//   if (values.length === 0) {
//     return 0;
//   }

//   let sum = 0;

//   for (const value of values) {
//     sum += value;
//   }

//   return sum;
// }

// console.log(calculateTotalSalary(salaries));

//! END

//TODO Завдання 9:
// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'

//? Виконання:
// const calculator = {
//   read(a, b) {
//     this.a = a;
//     this.b = b;
//   },
//   sum() {
//     if (!this.exist()) {
//       return 'No such propeties';
//     }
//     return this.a + this.b;
//   },
//   mult() {
//     if (!this.exist()) {
//       return 'No such propeties';
//     }
//     return this.a * this.b;
//   },
//   exist() {
//     return typeof this.a === 'number' && typeof this.b === 'number';
//   },
// };

// calculator.read(10, 2);
// console.log(calculator.sum());
// console.log(calculator.mult());

//! END

//TODO Завдання 10:
// Напишіть функцію calcTotalPrice(fruits, fruitName),
// яка приймає массив об'єктів (fruits) і рядок з назвою фрукта (fruitName).
// Функція рахує і повертає загальну вартість фрукта
// з таким ім'ям, ціною та кількістю з об'єкта.

// Зверніть увагу, що в масиві може бути кілька обʼєктів з однаковою
// назвою фрукта, це також треба урахувати.

// const fruits = [
//     { name: "Яблуко", price: 45, quantity: 7 },
//     { name: "Апельсин", price: 60, quantity: 4 },
//     { name: "Банан", price: 125, quantity: 8 },
//     { name: "Груша", price: 350, quantity: 2 },
//     { name: "Виноград", price: 440, quantity: 3 },
//     { name: "Банан", price: 125, quantity: 3 },
//   ];

//? Виконання:
const fruits = [
  { name: 'Яблуко', price: 45, quantity: 7 },
  { name: 'Апельсин', price: 60, quantity: 4 },
  { name: 'Банан', price: 125, quantity: 8 },
  { name: 'Груша', price: 350, quantity: 2 },
  { name: 'Виноград', price: 440, quantity: 3 },
  { name: 'Банан', price: 125, quantity: 3 },
];

function calcTotalPrice(fruits, fruitName) {}

console.log(calcTotalPrice());

//! END
