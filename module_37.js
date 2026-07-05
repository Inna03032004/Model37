// ============================
// МОДУЛЬ 37 — ПРАКТИЧЕСКИЕ ЗАДАЧИ
// Циклы, массивы, объекты, Set
// ============================


// ============================
// ЗАДАНИЕ 6.1 — ПАЛИНДРОМ
// ============================

function checkPalindrome() {
  const word = prompt('Введите слово');

  const normalized = word.toLowerCase().replace(/\s/g, '');
  const reversed = normalized.split('').reverse().join('');

  if (normalized === reversed) {
    console.log(`Слово ${word} является палиндромом`);
  } else {
    console.log(`Слово ${word} не является палиндромом`);
  }
}

// checkPalindrome();


// ============================
// ЗАДАНИЕ 6.2 — УНИКАЛЬНЫЕ ЗНАЧЕНИЯ
// ============================

function getUniqueValues() {
  const arr = [
    1, 2, 3, 1, 5, 4, 2, 3, 5,
    'they', "don't", 'know', 'that',
    'we', 'know', 'that', 'they', 'know'
  ];

  const uniqueArr = [...new Set(arr)];

  console.log(uniqueArr);
}

// getUniqueValues();


// ============================
// ЗАДАНИЕ 6.3 — МАССИВ ОТ 0 ДО N
// ============================

function createArrayFromZeroToN() {
  const input = Number(prompt('Введите число'));

  const result = [];

  for (let i = 0; i <= input; i++) {
    result.push(i);
  }

  console.log(result);
}

// createArrayFromZeroToN();


// ============================
// ЗАДАНИЕ 6.4 — КРЕСТИКИ-НОЛИКИ (ПОЛЕ)
// ============================

function drawTicTacToeField() {
  const size = 3;

  for (let i = 0; i < size; i++) {
    let row = '';

    for (let j = 0; j < size; j++) {
      row += (i + j) % 2 === 0 ? 'x ' : 'o ';
    }

    console.log(row.trim());
  }
}

// drawTicTacToeField();


// ============================
// ЗАДАНИЕ 6.5 — ОБЪЕКТ → МАССИВ ЗНАЧЕНИЙ
// ============================

function objectToArray() {
  const obj = {
    some: 'some',
    dom: 'text',
    arr: [1, 2, 3, 4, 5],
    tom: 'there'
  };

  const arrValues = [];

  for (let key in obj) {
    if (Array.isArray(obj[key])) {
      arrValues.push(...obj[key]);
    } else {
      arrValues.push(obj[key]);
    }
  }

  console.log(arrValues);
}

// objectToArray();