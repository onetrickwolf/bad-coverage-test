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

    it('should add a positive and negative number', () => {
      expect(calculator.add(5, -3)).toBe(2);
    });

    it('should add zero to a number', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });

    it('should handle floating point numbers', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    it('should handle large numbers', () => {
      expect(calculator.add(1000000, 2000000)).toBe(3000000);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(calculator.subtract(5, 3)).toBe(2);
    });

    it('should subtract two negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    it('should subtract a negative number from a positive number', () => {
      expect(calculator.subtract(5, -3)).toBe(8);
    });

    it('should subtract zero from a number', () => {
      expect(calculator.subtract(5, 0)).toBe(5);
    });

    it('should handle floating point numbers', () => {
      expect(calculator.subtract(0.3, 0.1)).toBeCloseTo(0.2);
    });

    it('should return negative result when subtracting larger from smaller', () => {
      expect(calculator.subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(calculator.multiply(5, 3)).toBe(15);
    });

    it('should multiply two negative numbers', () => {
      expect(calculator.multiply(-5, -3)).toBe(15);
    });

    it('should multiply a positive and negative number', () => {
      expect(calculator.multiply(5, -3)).toBe(-15);
    });

    it('should multiply by zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });

    it('should multiply by one', () => {
      expect(calculator.multiply(5, 1)).toBe(5);
    });

    it('should handle floating point numbers', () => {
      expect(calculator.multiply(0.2, 0.3)).toBeCloseTo(0.06);
    });

    it('should handle large numbers', () => {
      expect(calculator.multiply(1000, 1000)).toBe(1000000);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      expect(calculator.divide(6, 3)).toBe(2);
    });

    it('should divide two negative numbers', () => {
      expect(calculator.divide(-6, -3)).toBe(2);
    });

    it('should divide a positive by a negative number', () => {
      expect(calculator.divide(6, -3)).toBe(-2);
    });

    it('should divide a negative by a positive number', () => {
      expect(calculator.divide(-6, 3)).toBe(-2);
    });

    it('should handle division resulting in floating point', () => {
      expect(calculator.divide(5, 2)).toBe(2.5);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(5, 0)).toThrow('Cannot divide by zero');
    });

    it('should return zero when dividing zero by a number', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });

    it('should handle floating point numbers', () => {
      expect(calculator.divide(0.6, 0.3)).toBeCloseTo(2);
    });
  });

  describe('power', () => {
    it('should calculate power of positive base and exponent', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    it('should return 1 when exponent is 0', () => {
      expect(calculator.power(5, 0)).toBe(1);
      expect(calculator.power(0, 0)).toBe(1);
    });

    it('should return base when exponent is 1', () => {
      expect(calculator.power(5, 1)).toBe(5);
    });

    it('should handle negative exponents', () => {
      expect(calculator.power(2, -2)).toBeCloseTo(0.25);
    });

    it('should handle negative base with positive exponent', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
      expect(calculator.power(-2, 2)).toBe(4);
    });

    it('should handle negative base with negative exponent', () => {
      expect(calculator.power(-2, -2)).toBeCloseTo(0.25);
    });

    it('should handle fractional results', () => {
      expect(calculator.power(5, -1)).toBeCloseTo(0.2);
    });

    it('should handle large exponents', () => {
      expect(calculator.power(2, 10)).toBe(1024);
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

    it('should throw error for negative numbers', () => {
      expect(() => calculator.factorial(-1)).toThrow(
        'Factorial is not defined for negative numbers'
      );
      expect(() => calculator.factorial(-5)).toThrow(
        'Factorial is not defined for negative numbers'
      );
    });

    it('should handle larger factorials', () => {
      expect(calculator.factorial(10)).toBe(3628800);
    });

    it('should calculate factorial of 2', () => {
      expect(calculator.factorial(2)).toBe(2);
    });
  });

  describe('isPrime', () => {
    it('should return false for numbers less than or equal to 1', () => {
      expect(calculator.isPrime(1)).toBe(false);
      expect(calculator.isPrime(0)).toBe(false);
      expect(calculator.isPrime(-5)).toBe(false);
    });

    it('should return true for 2 and 3', () => {
      expect(calculator.isPrime(2)).toBe(true);
      expect(calculator.isPrime(3)).toBe(true);
    });

    it('should return false for even numbers greater than 2', () => {
      expect(calculator.isPrime(4)).toBe(false);
      expect(calculator.isPrime(6)).toBe(false);
      expect(calculator.isPrime(8)).toBe(false);
      expect(calculator.isPrime(100)).toBe(false);
    });

    it('should return false for multiples of 3', () => {
      expect(calculator.isPrime(9)).toBe(false);
      expect(calculator.isPrime(15)).toBe(false);
      expect(calculator.isPrime(21)).toBe(false);
    });

    it('should return true for prime numbers', () => {
      expect(calculator.isPrime(5)).toBe(true);
      expect(calculator.isPrime(7)).toBe(true);
      expect(calculator.isPrime(11)).toBe(true);
      expect(calculator.isPrime(13)).toBe(true);
      expect(calculator.isPrime(17)).toBe(true);
      expect(calculator.isPrime(19)).toBe(true);
      expect(calculator.isPrime(23)).toBe(true);
      expect(calculator.isPrime(29)).toBe(true);
    });

    it('should return false for composite numbers', () => {
      expect(calculator.isPrime(25)).toBe(false);
      expect(calculator.isPrime(27)).toBe(false);
      expect(calculator.isPrime(35)).toBe(false);
      expect(calculator.isPrime(49)).toBe(false);
    });

    it('should handle larger prime numbers', () => {
      expect(calculator.isPrime(97)).toBe(true);
      expect(calculator.isPrime(101)).toBe(true);
    });

    it('should handle larger composite numbers', () => {
      expect(calculator.isPrime(100)).toBe(false);
      expect(calculator.isPrime(121)).toBe(false);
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
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.fibonacci(-1)).toThrow(
        'Fibonacci is not defined for negative numbers'
      );
      expect(() => calculator.fibonacci(-5)).toThrow(
        'Fibonacci is not defined for negative numbers'
      );
    });

    it('should handle larger fibonacci numbers', () => {
      expect(calculator.fibonacci(10)).toBe(55);
    });

    it('should handle fibonacci(9)', () => {
      expect(calculator.fibonacci(9)).toBe(34);
    });
  });

  describe('Calculator instance', () => {
    it('should create a new instance of Calculator', () => {
      const calc = new Calculator();
      expect(calc).toBeInstanceOf(Calculator);
    });

    it('should have all required methods', () => {
      expect(typeof calculator.add).toBe('function');
      expect(typeof calculator.subtract).toBe('function');
      expect(typeof calculator.multiply).toBe('function');
      expect(typeof calculator.divide).toBe('function');
      expect(typeof calculator.power).toBe('function');
      expect(typeof calculator.factorial).toBe('function');
      expect(typeof calculator.isPrime).toBe('function');
      expect(typeof calculator.fibonacci).toBe('function');
    });
  });
});
