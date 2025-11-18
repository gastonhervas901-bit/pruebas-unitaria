const sum = require('../utils/suma');

describe('calculator', () => {
    test.each`
      firstValue | secondValue | expectedResult    
      ${3}       | ${1}        | ${4}
      ${4}      | ${1}        | ${5}
    `('$firstValue + $secondValue should return $expectedResult', ({firstValue, secondValue, expectedResult}) => {
      expect(sum(firstValue, secondValue)).toBe(expectedResult);

    });
  });
 describe('calculator1', () => {
    test.each`
      firstValue | secondValue | expectedResult    
      ${2}       | ${2}        | ${4}
      ${4}      | ${4}        | ${8}
    `('$firstValue + $secondValue should return $expectedResult', ({firstValue, secondValue, expectedResult}) => {
      expect(sum(firstValue, secondValue)).toBe(expectedResult);

    });
  });