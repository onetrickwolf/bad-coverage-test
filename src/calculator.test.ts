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

    test('should return sum of positive and negative numbers', () => {
      expect(calc.add(5, -3)).toBe(2);
    });

    test('should return sum of two negative numbers', () => {
      expect(calc.add(-5, -3)).toBe(-8);
    });

    test('should handle zero', () => {
      expect(calc.add(0, 5)).toBe(5);
      expect(calc.add(5, 0)).toBe(5);
      expect(calc.add(0, 0)).toBe(0);
    });

    test('should handle decimal numbers', () => {
      expect(calc.add(2.5, 3.7)).toBeCloseTo(6.2);
    });
  });

  describe('subtract', () => {
    test('should return difference of two positive numbers', () => {
      expect(calc.subtract(5, 3)).toBe(2);
    });

    test('should return difference when result is negative', () => {
      expect(calc.subtract(3, 5)).toBe(-2);
    });

    test('should handle negative numbers', () => {
      expect(calc.subtract(-5, -3)).toBe(-2);
      expect(calc.subtract(-3, -5)).toBe(2);
    });

    test('should handle zero', () => {
      expect(calc.subtract(5, 0)).toBe(5);
      expect(calc.subtract(0, 5)).toBe(-5);
      expect(calc.subtract(0, 0)).toBe(0);
    });

    test('should handle decimal numbers', () => {
      expect(calc.subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });
  });

  describe('multiply', () => {
    test('should return product of two positive numbers', () => {
      expect(calc.multiply(4, 5)).toBe(20);
    });

    test('should return product with negative numbers', () => {
      expect(calc.multiply(-4, 5)).toBe(-20);
      expect(calc.multiply(4, -5)).toBe(-20);
      expect(calc.multiply(-4, -5)).toBe(20);
    });

    test('should handle zero', () => {
      expect(calc.multiply(5, 0)).toBe(0);
      expect(calc.multiply(0, 5)).toBe(0);
      expect(calc.multiply(0, 0)).toBe(0);
    });

    test('should handle decimal numbers', () => {
      expect(calc.multiply(2.5, 4)).toBe(10);
      expect(calc.multiply(1.5, 2.5)).toBeCloseTo(3.75);
    });
  });

  describe('divide', () => {
    test('should return quotient of two positive numbers', () => {
      expect(calc.divide(10, 2)).toBe(5);
    });

    test('should handle negative numbers', () => {
      expect(calc.divide(-10, 2)).toBe(-5);
      expect(calc.divide(10, -2)).toBe(-5);
      expect(calc.divide(-10, -2)).toBe(5);
    });

    test('should handle decimal results', () => {
      expect(calc.divide(7, 2)).toBe(3.5);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => calc.divide(5, 0)).toThrow('Cannot divide by zero');
    });

    test('should return zero when dividing zero', () => {
      expect(calc.divide(0, 5)).toBe(0);
    });

    test('should handle decimal numbers', () => {
      expect(calc.divide(7.5, 2.5)).toBe(3);
    });
  });

  describe('power', () => {
    test('should calculate positive exponent', () => {
      expect(calc.power(2, 3)).toBe(8);
      expect(calc.power(5, 2)).toBe(25);
    });

    test('should handle exponent of zero', () => {
      expect(calc.power(5, 0)).toBe(1);
      expect(calc.power(0, 0)).toBe(1);
    });

    test('should handle exponent of one', () => {
      expect(calc.power(5, 1)).toBe(5);
    });

    test('should handle negative base', () => {
      expect(calc.power(-2, 3)).toBe(-8);
      expect(calc.power(-2, 2)).toBe(4);
    });

    test('should handle negative exponent', () => {
      expect(calc.power(2, -2)).toBe(0.25);
      expect(calc.power(10, -1)).toBe(0.1);
    });

    test('should handle base of zero', () => {
      expect(calc.power(0, 5)).toBe(0);
    });

    test('should handle base of one', () => {
      expect(calc.power(1, 100)).toBe(1);
    });
  });

  describe('factorial', () => {
    test('should calculate factorial of positive numbers', () => {
      expect(calc.factorial(0)).toBe(1);
      expect(calc.factorial(1)).toBe(1);
      expect(calc.factorial(5)).toBe(120);
      expect(calc.factorial(6)).toBe(720);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calc.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
      expect(() => calc.factorial(-5)).toThrow('Factorial is not defined for negative numbers');
    });

    test('should handle factorial of larger numbers', () => {
      expect(calc.factorial(10)).toBe(3628800);
    });
  });

  describe('isPrime', () => {
    test('should return false for numbers less than or equal to 1', () => {
      expect(calc.isPrime(-5)).toBe(false);
      expect(calc.isPrime(0)).toBe(false);
      expect(calc.isPrime(1)).toBe(false);
    });

    test('should return true for small primes', () => {
      expect(calc.isPrime(2)).toBe(true);
      expect(calc.isPrime(3)).toBe(true);
    });

    test('should return true for prime numbers', () => {
      expect(calc.isPrime(5)).toBe(true);
      expect(calc.isPrime(7)).toBe(true);
      expect(calc.isPrime(11)).toBe(true);
      expect(calc.isPrime(13)).toBe(true);
      expect(calc.isPrime(17)).toBe(true);
      expect(calc.isPrime(97)).toBe(true);
    });

    test('should return false for composite numbers', () => {
      expect(calc.isPrime(4)).toBe(false);
      expect(calc.isPrime(6)).toBe(false);
      expect(calc.isPrime(8)).toBe(false);
      expect(calc.isPrime(9)).toBe(false);
      expect(calc.isPrime(10)).toBe(false);
      expect(calc.isPrime(100)).toBe(false);
    });

    test('should return false for multiples of 2', () => {
      expect(calc.isPrime(14)).toBe(false);
      expect(calc.isPrime(16)).toBe(false);
    });

    test('should return false for multiples of 3', () => {
      expect(calc.isPrime(15)).toBe(false);
      expect(calc.isPrime(21)).toBe(false);
    });

    test('should handle larger prime numbers', () => {
      expect(calc.isPrime(101)).toBe(true);
      expect(calc.isPrime(103)).toBe(true);
    });

    test('should handle larger composite numbers', () => {
      expect(calc.isPrime(121)).toBe(false); // 11 * 11
      expect(calc.isPrime(143)).toBe(false); // 11 * 13
    });
  });

  describe('fibonacci', () => {
    test('should return correct fibonacci numbers for base cases', () => {
      expect(calc.fibonacci(0)).toBe(0);
      expect(calc.fibonacci(1)).toBe(1);
    });

    test('should calculate fibonacci sequence', () => {
      expect(calc.fibonacci(2)).toBe(1);
      expect(calc.fibonacci(3)).toBe(2);
      expect(calc.fibonacci(4)).toBe(3);
      expect(calc.fibonacci(5)).toBe(5);
      expect(calc.fibonacci(6)).toBe(8);
      expect(calc.fibonacci(7)).toBe(13);
      expect(calc.fibonacci(8)).toBe(21);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calc.fibonacci(-1)).toThrow('Fibonacci is not defined for negative numbers');
      expect(() => calc.fibonacci(-5)).toThrow('Fibonacci is not defined for negative numbers');
    });

    test('should handle larger fibonacci numbers', () => {
      expect(calc.fibonacci(10)).toBe(55);
    });
  });
});
