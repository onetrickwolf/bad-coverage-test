import { Calculator } from './calculator';

describe('Calculator', () => {
  let calc: Calculator;

  beforeEach(() => {
    calc = new Calculator();
  });

  describe('add', () => {
    test('should return sum of two positive numbers', () => {
      expect(calc.add(2, 3)).toBe(5);
    });

    test('should return sum with negative numbers', () => {
      expect(calc.add(-5, 3)).toBe(-2);
      expect(calc.add(5, -3)).toBe(2);
      expect(calc.add(-5, -3)).toBe(-8);
    });

    test('should handle zero', () => {
      expect(calc.add(0, 5)).toBe(5);
      expect(calc.add(5, 0)).toBe(5);
      expect(calc.add(0, 0)).toBe(0);
    });

    test('should handle decimals', () => {
      expect(calc.add(2.5, 3.7)).toBeCloseTo(6.2);
    });
  });

  describe('subtract', () => {
    test('should return difference of two numbers', () => {
      expect(calc.subtract(5, 3)).toBe(2);
    });

    test('should handle negative results', () => {
      expect(calc.subtract(3, 5)).toBe(-2);
    });

    test('should handle negative numbers', () => {
      expect(calc.subtract(-5, 3)).toBe(-8);
      expect(calc.subtract(5, -3)).toBe(8);
      expect(calc.subtract(-5, -3)).toBe(-2);
    });

    test('should handle zero', () => {
      expect(calc.subtract(5, 0)).toBe(5);
      expect(calc.subtract(0, 5)).toBe(-5);
      expect(calc.subtract(0, 0)).toBe(0);
    });

    test('should handle decimals', () => {
      expect(calc.subtract(5.7, 2.3)).toBeCloseTo(3.4);
    });
  });

  describe('multiply', () => {
    test('should return product of two numbers', () => {
      expect(calc.multiply(4, 5)).toBe(20);
    });

    test('should handle negative numbers', () => {
      expect(calc.multiply(-4, 5)).toBe(-20);
      expect(calc.multiply(4, -5)).toBe(-20);
      expect(calc.multiply(-4, -5)).toBe(20);
    });

    test('should handle zero', () => {
      expect(calc.multiply(0, 5)).toBe(0);
      expect(calc.multiply(5, 0)).toBe(0);
      expect(calc.multiply(0, 0)).toBe(0);
    });

    test('should handle decimals', () => {
      expect(calc.multiply(2.5, 4)).toBeCloseTo(10);
    });
  });

  describe('divide', () => {
    test('should return quotient of two numbers', () => {
      expect(calc.divide(10, 2)).toBe(5);
    });

    test('should handle negative numbers', () => {
      expect(calc.divide(-10, 2)).toBe(-5);
      expect(calc.divide(10, -2)).toBe(-5);
      expect(calc.divide(-10, -2)).toBe(5);
    });

    test('should handle decimals', () => {
      expect(calc.divide(7.5, 2.5)).toBeCloseTo(3);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => calc.divide(5, 0)).toThrow('Cannot divide by zero');
    });

    test('should handle zero as dividend', () => {
      expect(calc.divide(0, 5)).toBe(0);
    });

    test('should handle division resulting in repeating decimals', () => {
      expect(calc.divide(10, 3)).toBeCloseTo(3.333, 3);
    });
  });

  describe('power', () => {
    test('should calculate positive exponent', () => {
      expect(calc.power(2, 3)).toBe(8);
      expect(calc.power(5, 2)).toBe(25);
    });

    test('should return 1 for exponent of 0', () => {
      expect(calc.power(5, 0)).toBe(1);
      expect(calc.power(100, 0)).toBe(1);
    });

    test('should handle exponent of 1', () => {
      expect(calc.power(5, 1)).toBe(5);
    });

    test('should handle base of 0', () => {
      expect(calc.power(0, 5)).toBe(0);
      expect(calc.power(0, 0)).toBe(1);
    });

    test('should handle base of 1', () => {
      expect(calc.power(1, 100)).toBe(1);
    });

    test('should handle negative base', () => {
      expect(calc.power(-2, 3)).toBe(-8);
      expect(calc.power(-2, 2)).toBe(4);
    });

    test('should handle negative exponent', () => {
      expect(calc.power(2, -3)).toBeCloseTo(0.125);
      expect(calc.power(5, -2)).toBeCloseTo(0.04);
    });

    test('should handle large exponents', () => {
      expect(calc.power(2, 10)).toBe(1024);
    });
  });

  describe('factorial', () => {
    test('should calculate factorial of positive numbers', () => {
      expect(calc.factorial(5)).toBe(120);
      expect(calc.factorial(4)).toBe(24);
      expect(calc.factorial(3)).toBe(6);
    });

    test('should return 1 for factorial of 0', () => {
      expect(calc.factorial(0)).toBe(1);
    });

    test('should return 1 for factorial of 1', () => {
      expect(calc.factorial(1)).toBe(1);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calc.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
      expect(() => calc.factorial(-5)).toThrow('Factorial is not defined for negative numbers');
    });

    test('should calculate factorial of 2', () => {
      expect(calc.factorial(2)).toBe(2);
    });

    test('should calculate larger factorials', () => {
      expect(calc.factorial(6)).toBe(720);
      expect(calc.factorial(7)).toBe(5040);
    });
  });

  describe('isPrime', () => {
    test('should return false for numbers less than or equal to 1', () => {
      expect(calc.isPrime(1)).toBe(false);
      expect(calc.isPrime(0)).toBe(false);
      expect(calc.isPrime(-5)).toBe(false);
    });

    test('should return true for 2 and 3', () => {
      expect(calc.isPrime(2)).toBe(true);
      expect(calc.isPrime(3)).toBe(true);
    });

    test('should return false for even numbers greater than 2', () => {
      expect(calc.isPrime(4)).toBe(false);
      expect(calc.isPrime(10)).toBe(false);
      expect(calc.isPrime(100)).toBe(false);
    });

    test('should return false for multiples of 3 greater than 3', () => {
      expect(calc.isPrime(9)).toBe(false);
      expect(calc.isPrime(15)).toBe(false);
      expect(calc.isPrime(27)).toBe(false);
    });

    test('should return true for prime numbers', () => {
      expect(calc.isPrime(5)).toBe(true);
      expect(calc.isPrime(7)).toBe(true);
      expect(calc.isPrime(11)).toBe(true);
      expect(calc.isPrime(13)).toBe(true);
      expect(calc.isPrime(17)).toBe(true);
      expect(calc.isPrime(19)).toBe(true);
      expect(calc.isPrime(23)).toBe(true);
      expect(calc.isPrime(29)).toBe(true);
    });

    test('should return false for composite numbers', () => {
      expect(calc.isPrime(25)).toBe(false);
      expect(calc.isPrime(35)).toBe(false);
      expect(calc.isPrime(49)).toBe(false);
      expect(calc.isPrime(77)).toBe(false);
    });

    test('should handle larger prime numbers', () => {
      expect(calc.isPrime(97)).toBe(true);
      expect(calc.isPrime(101)).toBe(true);
    });

    test('should handle larger composite numbers', () => {
      expect(calc.isPrime(100)).toBe(false);
      expect(calc.isPrime(121)).toBe(false);
    });
  });

  describe('fibonacci', () => {
    test('should return 0 for n=0', () => {
      expect(calc.fibonacci(0)).toBe(0);
    });

    test('should return 1 for n=1', () => {
      expect(calc.fibonacci(1)).toBe(1);
    });

    test('should calculate fibonacci for small numbers', () => {
      expect(calc.fibonacci(2)).toBe(1);
      expect(calc.fibonacci(3)).toBe(2);
      expect(calc.fibonacci(4)).toBe(3);
      expect(calc.fibonacci(5)).toBe(5);
      expect(calc.fibonacci(6)).toBe(8);
    });

    test('should calculate fibonacci for larger numbers', () => {
      expect(calc.fibonacci(7)).toBe(13);
      expect(calc.fibonacci(8)).toBe(21);
      expect(calc.fibonacci(10)).toBe(55);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calc.fibonacci(-1)).toThrow('Fibonacci is not defined for negative numbers');
      expect(() => calc.fibonacci(-5)).toThrow('Fibonacci is not defined for negative numbers');
    });
  });
});
