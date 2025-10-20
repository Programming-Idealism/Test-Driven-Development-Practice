'use strict';

// Functionality:

function capitalize(str) {
  if (str.length === 0) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
  if (str.length === 0) return '';
  return str.split('').reverse().join('');
}

const calculator = {
  add(a, b) {
    return a + b;
  },

  subtract(a, b) {
    return a - b;
  },

  multiply(a, b) {
    return a * b;
  },

  divide(a, b) {
    return a / b;
  },
};

function caesarCipher(str, shiftFactor) {
  const result = [];

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const code = char.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      const base = 65;
      const shifted = ((((code - base + shiftFactor) % 26) + 26) % 26) + base;
      result.push(String.fromCharCode(shifted));
    } else if (code >= 97 && code <= 122) {
      const base = 97;
      const shifted = ((((code - base + shiftFactor) % 26) + 26) % 26) + base;
      result.push(String.fromCharCode(shifted));
    } else {
      result.push(char);
    }
  }
  return result.join('');
}

function analyzeArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error('This function needs a non-empty array');
  }
  let sum = 0;
  let count = 0;
  let min = arr[0];
  let max = arr[0];
  const length = arr.length;
  for (let i = 0; i < arr.length; i++) {
    count++;
    sum += arr[i];
    if (arr[i] < min) {
      min = arr[i];
    }
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  const average = sum / count;
  return { average, min, max, length };
}

const object = analyzeArray([1, 8, 3, 4, 2, 6]);

// Unit Testing:

test('Is the string being capitalized?', () => {
  expect(capitalize('ori')).toBe('Ori');
});

test('Is the string being reversed?', () => {
  expect(reverseString('hello')).toBe('olleh');
});

describe('Checking various calculation tests', () => {
  test('check if it adds correctly', () => {
    expect(calculator.add(4, 2)).toBe(6);
  });
  test('check if it subtracts correctly', () => {
    expect(calculator.subtract(4, 2)).toBe(2);
  });
  test('check if it multiplies correctly', () => {
    expect(calculator.multiply(4, 2)).toBe(8);
  });
  test('check if it divides correctly', () => {
    expect(calculator.divide(4, 2)).toBe(2);
  });
});

describe('It deciphers strings properly?', () => {
  test('Test 1:', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });
  test('Test 2:', () => {
    expect(caesarCipher('fb', 1)).toBe('gc');
  });
  test('Test 3:', () => {
    expect(caesarCipher('bfl', 2)).toBe('dhn');
  });
  test('Test 4:', () => {
    expect(caesarCipher('xyz', 4)).toBe('bcd');
  });
});

describe('Assessment of analyzeArray functionality', () => {
  test('What is the average of the object array?', () => {
    expect(object.average).toBe(4);
  });
  test('What is the minimum of the object array?', () => {
    expect(object.min).toBe(1);
  });
  test('What is the maximum of the object array?', () => {
    expect(object.max).toBe(8);
  });
  test('What is the length of the object array?', () => {
    expect(object.length).toBe(6);
  });
});
