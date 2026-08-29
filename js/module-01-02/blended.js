'use strict';

//? За допомогою циклу `for` виведи числа від 1 до 5. Кожне число має з’явитися в консолі на окремому рядку.

// function numbers(start, end) {
//   for (let i = start; i <= end; i += 1) {
//     console.log(i);
//   }
// }

// numbers(1, 5);
//*END

//? Створи `removeSpaces(text)`. Циклом побудуй новий рядок, додаючи лише символи, які не є пробілами. Перір `'learn js daily'`.

// function removeSpaces(text) {
//   let newString = '';
//   for (let i = 0; i < text.length; i += 1) {
//     if (text[i] !== ' ') {
//       newString += text[i];
//     }
//   }
//   return newString;
// }

// console.log(removeSpaces('learn js daily'));
//*END

//? Створи `reverseText(text)`, яка проходить від останнього символу до першого і повертає перевернутий рядок. Перевір `'browser'`.

// function reverseText(text) {
//   let newText = '';
//   for (let i = text.length - 1; i >= 0; i--) {
//     newText += text[i];
//   }
//   return newText;
// }

// console.log(reverseText('browser'));
//*END

//? Створи `hideVowels(text)`. Без `replace()` пройди циклом і заміни англійські голосні в будь-якому регістрі на `*`. Інші символи залиш без змін. Перевір `'Frontend'`.

// function hideVowels(text) {
//   let newText = '';
//   const vowels = 'aoieu';

//   for (let i = 0; i < text.length; i += 1) {
//     const symbol = text[i];
//     const symbolLower = symbol.toLowerCase();
//     const isVowel = vowels.includes(symbolLower);
//     newText += isVowel ? '*' : symbol;
//   }

//   return newText;
// }

// console.log(hideVowels('Frontend'));
//*END

//? Створи `getInitials(fullName)`. Після `trim()` додай у результат першу літеру рядка та кожну літеру після пробілу. Ініціали мають бути великими й розділеними крапками. Перевір `'  olena kovalenko  '`.

// function getInitials(fullName) {
//   let temp = fullName.trim();
//   let result = temp[0].toUpperCase() + '.';

//   for (let i = 1; i < temp.length; i += 1) {
//     if (temp[i] === ' ') {
//       result += temp[i + 1].toUpperCase() + '.';
//     }
//   }
//   return result;
// }

// console.log(getInitials('  olena kovalenko  '));
//*END

//? Створи `findLongestWord(text)`. Не використовуй масиви або `split()`. Проходь по рядку разом із додатковим пробілом у кінці, накопичуй поточне слово й запам’ятовуй найдовше. Перевір `'learning loops builds skill'`.

// function findLongestWord(text) {
//   let currentWord = '';
//   let longestWord = '';

//   for (let i = 0; i < text.length; i += 1) {
//     currentWord += text[i];
//     if (text[i] === ' ' || i === text.length - 1) {
//       if (currentWord.length > longestWord.length) {
//         longestWord = currentWord;
//       }
//       currentWord = '';
//     }
//   }

//   return longestWord;
// }

//! Інакше можливе рішення
// function findLongestWord(text) {
//   return text
//     .split(' ')
//     .reduce((longestWord, currentWord) =>
//       currentWord.length > longestWord.length ? currentWord : longestWord,
//     );
// }

// console.log(findLongestWord('learning loops builds skill'));
