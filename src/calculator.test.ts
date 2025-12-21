import { Calculator } from './calculator';

describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(calculator.add(5, 3)).toBe(8);
    });

    it('should add two negative numbers', () => {
      expect(calculator.add(-5, -3)).toBe(-8);
    });

    it('should add positive and negative numbers', () => {
      expect(calculator.add(5, -3)).toBe(2);
      expect(calculator.add(-5, 3)).toBe(-2);
    });

    it('should add zero to a number', () => {
      expect(calculator.add(5, 0)).toBe(5);
      expect(calculator.add(0, 5)).toBe(5);
    });

    it('should add decimal numbers', () => {
      expect(calculator.add(1.5, 2.3)).toBeCloseTo(3.8);
    });

    it('should handle very large numbers', () => {
      expect(calculator.add(1e10, 2e10)).toBe(3e10);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(calculator.subtract(10, 3)).toBe(7);
    });

    it('should subtract two negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    it('should subtract negative from positive', () => {
      expect(calculator.subtract(5, -3)).toBe(8);
    });

    it('should subtract positive from negative', () => {
      expect(calculator.subtract(-5, 3)).toBe(-8);
    });

    it('should subtract zero from a number', () => {
      expect(calculator.subtract(5, 0)).toBe(5);
    });

    it('should subtract a number from zero', () => {
      expect(calculator.subtract(0, 5)).toBe(-5);
    });

    it('should subtract decimal numbers', () => {
      expect(calculator.subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });

    it('should result in zero when subtracting equal numbers', () => {
      expect(calculator.subtract(5, 5)).toBe(0);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(calculator.multiply(5, 3)).toBe(15);
    });

    it('should multiply two negative numbers', () => {
      expect(calculator.multiply(-5, -3)).toBe(15);
    });

    it('should multiply positive and negative numbers', () => {
      expect(calculator.multiply(5, -3)).toBe(-15);
      expect(calculator.multiply(-5, 3)).toBe(-15);
    });

    it('should multiply by zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
      expect(calculator.multiply(0, 5)).toBe(0);
    });

    it('should multiply by one', () => {
      expect(calculator.multiply(5, 1)).toBe(5);
      expect(calculator.multiply(1, 5)).toBe(5);
    });

    it('should multiply decimal numbers', () => {
      expect(calculator.multiply(2.5, 4)).toBe(10);
      expect(calculator.multiply(1.5, 2.5)).toBeCloseTo(3.75);
    });

    it('should handle very large numbers', () => {
      expect(calculator.multiply(1e5, 1e5)).toBe(1e10);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    it('should divide two negative numbers', () => {
      expect(calculator.divide(-10, -2)).toBe(5);
    });

    it('should divide positive by negative', () => {
      expect(calculator.divide(10, -2)).toBe(-5);
    });

    it('should divide negative by positive', () => {
      expect(calculator.divide(-10, 2)).toBe(-5);
    });

    it('should divide zero by a number', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Cannot divide by zero');
    });

    it('should throw error when dividing zero by zero', () => {
      expect(() => calculator.divide(0, 0)).toThrow('Cannot divide by zero');
    });

    it('should divide decimal numbers', () => {
      expect(calculator.divide(7.5, 2.5)).toBe(3);
    });

    it('should handle division resulting in decimals', () => {
      expect(calculator.divide(5, 2)).toBe(2.5);
    });

    it('should divide by one', () => {
      expect(calculator.divide(5, 1)).toBe(5);
    });
  });

  describe('power', () => {
    it('should calculate power with positive exponent', () => {
      expect(calculator.power(2, 3)).toBe(8);
      expect(calculator.power(5, 2)).toBe(25);
    });

    it('should return 1 when exponent is zero', () => {
      expect(calculator.power(5, 0)).toBe(1);
      expect(calculator.power(0, 0)).toBe(1);
    });

    it('should calculate power with negative exponent', () => {
      expect(calculator.power(2, -1)).toBe(0.5);
      expect(calculator.power(2, -3)).toBe(0.125);
    });

    it('should handle base of 1', () => {
      expect(calculator.power(1, 5)).toBe(1);
      expect(calculator.power(1, 0)).toBe(1);
    });

    it('should handle base of 0 with positive exponent', () => {
      expect(calculator.power(0, 1)).toBe(0);
      expect(calculator.power(0, 5)).toBe(0);
    });

    it('should handle negative base', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
      expect(calculator.power(-2, 2)).toBe(4);
    });

    it('should handle decimal base', () => {
      expect(calculator.power(1.5, 2)).toBe(2.25);
    });

    it('should handle exponent of 1', () => {
      expect(calculator.power(5, 1)).toBe(5);
    });
  });

  describe('factorial', () => {
    it('should calculate factorial of 0', () => {
      expect(calculator.factorial(0)).toBe(1);
    });

    it('should calculate factorial of 1', () => {
      expect(calculator.factorial(1)).toBe(1);
    });

    it('should calculate factorial of positive numbers', () => {
      expect(calculator.factorial(5)).toBe(120);
      expect(calculator.factorial(3)).toBe(6);
      expect(calculator.factorial(4)).toBe(24);
    });

    it('should calculate factorial of 2', () => {
      expect(calculator.factorial(2)).toBe(2);
    });

    it('should calculate factorial of 10', () => {
      expect(calculator.factorial(10)).toBe(3628800);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
      expect(() => calculator.factorial(-5)).toThrow('Factorial is not defined for negative numbers');
    });

    it('should handle large factorials', () => {
      expect(calculator.factorial(7)).toBe(5040);
    });
  });

  describe('isPrime', () => {
    it('should return false for numbers less than or equal to 1', () => {
      expect(calculator.isPrime(0)).toBe(false);
      expect(calculator.isPrime(1)).toBe(false);
      expect(calculator.isPrime(-5)).toBe(false);
    });

    it('should return true for 2 and 3', () => {
      expect(calculator.isPrime(2)).toBe(true);
      expect(calculator.isPrime(3)).toBe(true);
    });

    it('should return true for prime numbers', () => {
      expect(calculator.isPrime(5)).toBe(true);
      expect(calculator.isPrime(7)).toBe(true);
      expect(calculator.isPrime(11)).toBe(true);
      expect(calculator.isPrime(13)).toBe(true);
      expect(calculator.isPrime(17)).toBe(true);
      expect(calculator.isPrime(19)).toBe(true);
      expect(calculator.isPrime(23)).toBe(true);
      expect(calculator.isPrime(97)).toBe(true);
    });

    it('should return false for composite numbers', () => {
      expect(calculator.isPrime(4)).toBe(false);
      expect(calculator.isPrime(6)).toBe(false);
      expect(calculator.isPrime(8)).toBe(false);
      expect(calculator.isPrime(9)).toBe(false);
      expect(calculator.isPrime(10)).toBe(false);
      expect(calculator.isPrime(12)).toBe(false);
      expect(calculator.isPrime(15)).toBe(false);
    });

    it('should return false for even numbers greater than 2', () => {
      expect(calculator.isPrime(100)).toBe(false);
      expect(calculator.isPrime(1000)).toBe(false);
    });

    it('should return false for multiples of 3', () => {
      expect(calculator.isPrime(9)).toBe(false);
      expect(calculator.isPrime(21)).toBe(false);
      expect(calculator.isPrime(27)).toBe(false);
    });

    it('should handle larger prime numbers', () => {
      expect(calculator.isPrime(101)).toBe(true);
      expect(calculator.isPrime(103)).toBe(true);
    });

    it('should handle larger composite numbers', () => {
      expect(calculator.isPrime(121)).toBe(false); // 11 * 11
      expect(calculator.isPrime(143)).toBe(false); // 11 * 13
    });
  });

  describe('fibonacci', () => {
    it('should return 0 for fibonacci(0)', () => {
      expect(calculator.fibonacci(0)).toBe(0);
    });

    it('should return 1 for fibonacci(1)', () => {
      expect(calculator.fibonacci(1)).toBe(1);
    });

    it('should calculate fibonacci numbers correctly', () => {
      expect(calculator.fibonacci(2)).toBe(1);
      expect(calculator.fibonacci(3)).toBe(2);
      expect(calculator.fibonacci(4)).toBe(3);
      expect(calculator.fibonacci(5)).toBe(5);
      expect(calculator.fibonacci(6)).toBe(8);
      expect(calculator.fibonacci(7)).toBe(13);
      expect(calculator.fibonacci(8)).toBe(21);
      expect(calculator.fibonacci(10)).toBe(55);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.fibonacci(-1)).toThrow('Fibonacci is not defined for negative numbers');
      expect(() => calculator.fibonacci(-5)).toThrow('Fibonacci is not defined for negative numbers');
    });

    it('should handle larger fibonacci numbers', () => {
      expect(calculator.fibonacci(15)).toBe(610);
    });
  });

  describe('integration tests', () => {
    it('should chain operations correctly', () => {
      const result1 = calculator.add(5, 3);
      const result2 = calculator.multiply(result1, 2);
      const result3 = calculator.subtract(result2, 4);
      expect(result3).toBe(12);
    });

    it('should handle complex mathematical expressions', () => {
      const a = calculator.power(2, 3); // 8
      const b = calculator.factorial(3); // 6
      const c = calculator.add(a, b); // 14
      const d = calculator.divide(c, 2); // 7
      expect(d).toBe(7);
    });

    it('should work with fibonacci and isPrime', () => {
      const fib5 = calculator.fibonacci(5); // 5
      expect(calculator.isPrime(fib5)).toBe(true);

      const fib6 = calculator.fibonacci(6); // 8
      expect(calculator.isPrime(fib6)).toBe(false);
    });
  });

  describe('edge cases', () => {
    it('should handle very small decimal numbers', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    it('should handle negative zero', () => {
      expect(calculator.add(-0, 0)).toBe(0);
      expect(calculator.multiply(-0, 5)).toBe(-0);
    });

    it('should handle Infinity scenarios', () => {
      expect(calculator.multiply(Infinity, 2)).toBe(Infinity);
      expect(calculator.divide(5, Infinity)).toBe(0);
    });
  });
});
