const isUpperCase = require('../utils/esmayuscula');

describe('isUpperCase', () => {
    test.each`
       sentence | expectedResult    
    ${"gaston"}        | ${false}
    ${"GASTON"}        | ${true}
     ${"GASTOn yo"}       | ${false} 
     ${"gASTOn"}       | ${false} 
     ${"GASTOn"}       | ${false} 
     ${"GAS1TOn"}       | ${false} 
     ${"GA STOn"}       | ${false} 
     ${"GA yo STOn"}       | ${false} 
     ${"GAsTOn"}       | ${false} 
    `('$sentence should return $expectedResult', ({sentence, expectedResult}) => {
      expect(isUpperCase(sentence)).toBe(expectedResult);
    });
  });