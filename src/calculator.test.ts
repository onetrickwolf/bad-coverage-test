import { Calculator } from './calculator';

describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    it('should add two negative numbers', () => {
      expect(calculator.add(-2, -3)).toBe(-5);
    });

    it('should add a positive and a negative number', () => {
      expect(calculator.add(5, -3)).toBe(2);
    });

    it('should add zero to a number', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    it('should handle large numbers', () => {
      expect(calculator.add(1e10, 1e10)).toBe(2e10);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(calculator.subtract(5, 3)).toBe(2);
    });

    it('should subtract two negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    it('should handle subtraction resulting in negative', () => {
      expect(calculator.subtract(3, 5)).toBe(-2);
    });

    it('should subtract zero from a number', () => {
      expect(calculator.subtract(5, 0)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(calculator.subtract(0.3, 0.1)).toBeCloseTo(0.2);
    });

    it('should handle large numbers', () => {
      expect(calculator.subtract(1e10, 5e9)).toBe(5e9);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    it('should multiply two negative numbers', () => {
      expect(calculator.multiply(-4, -5)).toBe(20);
    });

    it('should multiply a positive and negative number', () => {
      expect(calculator.multiply(4, -5)).toBe(-20);
    });

    it('should handle multiplication by zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });

    it('should handle multiplication by one', () => {
      expect(calculator.multiply(5, 1)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(calculator.multiply(0.2, 0.5)).toBeCloseTo(0.1);
    });

    it('should handle large numbers', () => {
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

    it('should divide a positive by negative number', () => {
      expect(calculator.divide(10, -2)).toBe(-5);
    });

    it('should handle division by one', () => {
      expect(calculator.divide(5, 1)).toBe(5);
    });

    it('should handle decimal results', () => {
      expect(calculator.divide(5, 2)).toBe(2.5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(5, 0)).toThrow('Cannot divide by zero');
    });

    it('should throw error when dividing zero by zero', () => {
      expect(() => calculator.divide(0, 0)).toThrow('Cannot divide by zero');
    });

    it('should handle division of zero by non-zero', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });
  });

  describe('power', () => {
    it('should calculate power with positive exponent', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    it('should handle power of zero', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });

    it('should handle zero to the power of zero', () => {
      expect(calculator.power(0, 0)).toBe(1);
    });

    it('should handle power of one', () => {
      expect(calculator.power(5, 1)).toBe(5);
    });

    it('should handle base of zero with positive exponent', () => {
      expect(calculator.power(0, 5)).toBe(0);
    });

    it('should handle base of one', () => {
      expect(calculator.power(1, 100)).toBe(1);
    });

    it('should handle negative exponent', () => {
      expect(calculator.power(2, -3)).toBeCloseTo(0.125);
    });

    it('should handle negative base with positive exponent', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });

    it('should handle negative base with even exponent', () => {
      expect(calculator.power(-2, 2)).toBe(4);
    });

    it('should handle decimal base', () => {
      expect(calculator.power(1.5, 2)).toBeCloseTo(2.25);
    });
  });

  describe('factorial', () => {
    it('should calculate factorial of zero', () => {
      expect(calculator.factorial(0)).toBe(1);
    });

    it('should calculate factorial of one', () => {
      expect(calculator.factorial(1)).toBe(1);
    });

    it('should calculate factorial of positive numbers', () => {
      expect(calculator.factorial(5)).toBe(120);
    });

    it('should calculate factorial of larger numbers', () => {
      expect(calculator.factorial(7)).toBe(5040);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.factorial(-1)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should throw error for negative numbers (larger negative)', () => {
      expect(() => calculator.factorial(-5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });
  });

  describe('isPrime', () => {
    it('should return false for numbers less than or equal to 1', () => {
      expect(calculator.isPrime(0)).toBe(false);
      expect(calculator.isPrime(1)).toBe(false);
      expect(calculator.isPrime(-5)).toBe(false);
    });

    it('should return true for 2', () => {
      expect(calculator.isPrime(2)).toBe(true);
    });

    it('should return true for 3', () => {
      expect(calculator.isPrime(3)).toBe(true);
    });

    it('should return false for even numbers greater than 2', () => {
      expect(calculator.isPrime(4)).toBe(false);
      expect(calculator.isPrime(100)).toBe(false);
    });

    it('should return false for multiples of 3', () => {
      expect(calculator.isPrime(9)).toBe(false);
      expect(calculator.isPrime(27)).toBe(false);
    });

    it('should return true for prime numbers', () => {
      expect(calculator.isPrime(5)).toBe(true);
      expect(calculator.isPrime(7)).toBe(true);
      expect(calculator.isPrime(11)).toBe(true);
      expect(calculator.isPrime(13)).toBe(true);
      expect(calculator.isPrime(17)).toBe(true);
      expect(calculator.isPrime(19)).toBe(true);
    });

    it('should return false for composite numbers', () => {
      expect(calculator.isPrime(15)).toBe(false);
      expect(calculator.isPrime(21)).toBe(false);
      expect(calculator.isPrime(25)).toBe(false);
      expect(calculator.isPrime(49)).toBe(false);
    });

    it('should handle larger prime numbers', () => {
      expect(calculator.isPrime(97)).toBe(true);
      expect(calculator.isPrime(101)).toBe(true);
    });

    it('should handle larger composite numbers', () => {
      expect(calculator.isPrime(91)).toBe(false);
      expect(calculator.isPrime(143)).toBe(false);
    });
  });

  describe('fibonacci', () => {
    it('should return 0 for fibonacci(0)', () => {
      expect(calculator.fibonacci(0)).toBe(0);
    });

    it('should return 1 for fibonacci(1)', () => {
      expect(calculator.fibonacci(1)).toBe(1);
    });

    it('should calculate fibonacci for small numbers', () => {
      expect(calculator.fibonacci(2)).toBe(1);
      expect(calculator.fibonacci(3)).toBe(2);
      expect(calculator.fibonacci(4)).toBe(3);
      expect(calculator.fibonacci(5)).toBe(5);
      expect(calculator.fibonacci(6)).toBe(8);
    });

    it('should calculate fibonacci for larger numbers', () => {
      expect(calculator.fibonacci(10)).toBe(55);
      expect(calculator.fibonacci(15)).toBe(610);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.fibonacci(-1)).toThrow(
        'Fibonacci is not defined for negative numbers'
      );
    });

    it('should throw error for larger negative numbers', () => {
      expect(() => calculator.fibonacci(-10)).toThrow(
        'Fibonacci is not defined for negative numbers'
      );
    });
  });

  describe('Calculator instance', () => {
    it('should create a new Calculator instance', () => {
      const calc = new Calculator();
      expect(calc).toBeInstanceOf(Calculator);
    });

    it('should allow multiple instances to work independently', () => {
      const calc1 = new Calculator();
      const calc2 = new Calculator();

      expect(calc1.add(2, 3)).toBe(5);
      expect(calc2.add(4, 5)).toBe(9);
    });
  });

  describe('Edge cases and boundary conditions', () => {
    it('should handle Number.MAX_SAFE_INTEGER', () => {
      const max = Number.MAX_SAFE_INTEGER;
      expect(calculator.add(max, 0)).toBe(max);
    });

    it('should handle Number.MIN_SAFE_INTEGER', () => {
      const min = Number.MIN_SAFE_INTEGER;
      expect(calculator.subtract(min, 0)).toBe(min);
    });

    it('should handle very small decimal numbers', () => {
      expect(calculator.add(1e-10, 1e-10)).toBeCloseTo(2e-10);
    });

    it('should handle infinity in addition', () => {
      expect(calculator.add(Infinity, 1)).toBe(Infinity);
    });

    it('should handle negative infinity in subtraction', () => {
      expect(calculator.subtract(-Infinity, 1)).toBe(-Infinity);
    });
  });
});
