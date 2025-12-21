import {
  add,
  subtract,
  multiply,
  divide,
  power,
  sqrt,
  factorial,
  isPrime,
  abs,
  round,
  Calculator,
  average,
  max,
  min,
} from './math';

describe('Math Utility Functions', () => {
  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('should add two negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    it('should add positive and negative numbers', () => {
      expect(add(5, -3)).toBe(2);
      expect(add(-5, 3)).toBe(-2);
    });

    it('should add zero', () => {
      expect(add(5, 0)).toBe(5);
      expect(add(0, 5)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(add(1.5, 2.5)).toBe(4);
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it('should subtract two negative numbers', () => {
      expect(subtract(-5, -3)).toBe(-2);
    });

    it('should subtract negative from positive', () => {
      expect(subtract(5, -3)).toBe(8);
    });

    it('should handle zero', () => {
      expect(subtract(5, 0)).toBe(5);
      expect(subtract(0, 5)).toBe(-5);
    });

    it('should handle decimal numbers', () => {
      expect(subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(multiply(3, 4)).toBe(12);
    });

    it('should multiply two negative numbers', () => {
      expect(multiply(-3, -4)).toBe(12);
    });

    it('should multiply positive and negative', () => {
      expect(multiply(3, -4)).toBe(-12);
      expect(multiply(-3, 4)).toBe(-12);
    });

    it('should multiply by zero', () => {
      expect(multiply(5, 0)).toBe(0);
      expect(multiply(0, 5)).toBe(0);
    });

    it('should multiply by one', () => {
      expect(multiply(5, 1)).toBe(5);
      expect(multiply(1, 5)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(multiply(2.5, 4)).toBe(10);
      expect(multiply(0.1, 0.2)).toBeCloseTo(0.02);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });

    it('should divide two negative numbers', () => {
      expect(divide(-10, -2)).toBe(5);
    });

    it('should divide positive by negative', () => {
      expect(divide(10, -2)).toBe(-5);
      expect(divide(-10, 2)).toBe(-5);
    });

    it('should divide by one', () => {
      expect(divide(5, 1)).toBe(5);
    });

    it('should handle decimal results', () => {
      expect(divide(5, 2)).toBe(2.5);
      expect(divide(1, 3)).toBeCloseTo(0.333333);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => divide(5, 0)).toThrow('Division by zero is not allowed');
    });

    it('should handle division of zero', () => {
      expect(divide(0, 5)).toBe(0);
    });
  });

  describe('power', () => {
    it('should calculate power of positive numbers', () => {
      expect(power(2, 3)).toBe(8);
      expect(power(5, 2)).toBe(25);
    });

    it('should handle power of zero', () => {
      expect(power(5, 0)).toBe(1);
      expect(power(0, 5)).toBe(0);
    });

    it('should handle power of one', () => {
      expect(power(5, 1)).toBe(5);
      expect(power(1, 5)).toBe(1);
    });

    it('should handle negative exponents', () => {
      expect(power(2, -2)).toBe(0.25);
      expect(power(10, -1)).toBe(0.1);
    });

    it('should handle negative base', () => {
      expect(power(-2, 3)).toBe(-8);
      expect(power(-2, 2)).toBe(4);
    });

    it('should handle decimal exponents', () => {
      expect(power(4, 0.5)).toBe(2);
      expect(power(27, 1/3)).toBeCloseTo(3);
    });
  });

  describe('sqrt', () => {
    it('should calculate square root of positive numbers', () => {
      expect(sqrt(4)).toBe(2);
      expect(sqrt(9)).toBe(3);
      expect(sqrt(16)).toBe(4);
    });

    it('should calculate square root of zero', () => {
      expect(sqrt(0)).toBe(0);
    });

    it('should handle decimal numbers', () => {
      expect(sqrt(2)).toBeCloseTo(1.414213);
      expect(sqrt(0.25)).toBe(0.5);
    });

    it('should throw error for negative numbers', () => {
      expect(() => sqrt(-1)).toThrow('Cannot calculate square root of negative number');
      expect(() => sqrt(-9)).toThrow('Cannot calculate square root of negative number');
    });
  });

  describe('factorial', () => {
    it('should calculate factorial of positive integers', () => {
      expect(factorial(0)).toBe(1);
      expect(factorial(1)).toBe(1);
      expect(factorial(5)).toBe(120);
      expect(factorial(10)).toBe(3628800);
    });

    it('should throw error for negative numbers', () => {
      expect(() => factorial(-1)).toThrow('Factorial is not defined for negative numbers');
      expect(() => factorial(-5)).toThrow('Factorial is not defined for negative numbers');
    });

    it('should throw error for non-integers', () => {
      expect(() => factorial(2.5)).toThrow('Factorial requires an integer');
      expect(() => factorial(1.1)).toThrow('Factorial requires an integer');
    });
  });

  describe('isPrime', () => {
    it('should return true for prime numbers', () => {
      expect(isPrime(2)).toBe(true);
      expect(isPrime(3)).toBe(true);
      expect(isPrime(5)).toBe(true);
      expect(isPrime(7)).toBe(true);
      expect(isPrime(11)).toBe(true);
      expect(isPrime(13)).toBe(true);
      expect(isPrime(17)).toBe(true);
      expect(isPrime(19)).toBe(true);
      expect(isPrime(23)).toBe(true);
    });

    it('should return false for non-prime numbers', () => {
      expect(isPrime(4)).toBe(false);
      expect(isPrime(6)).toBe(false);
      expect(isPrime(8)).toBe(false);
      expect(isPrime(9)).toBe(false);
      expect(isPrime(10)).toBe(false);
      expect(isPrime(15)).toBe(false);
      expect(isPrime(21)).toBe(false);
    });

    it('should return false for numbers less than or equal to 1', () => {
      expect(isPrime(1)).toBe(false);
      expect(isPrime(0)).toBe(false);
      expect(isPrime(-1)).toBe(false);
      expect(isPrime(-5)).toBe(false);
    });

    it('should handle large prime numbers', () => {
      expect(isPrime(97)).toBe(true);
      expect(isPrime(100)).toBe(false);
    });
  });

  describe('abs', () => {
    it('should return absolute value of positive numbers', () => {
      expect(abs(5)).toBe(5);
      expect(abs(10.5)).toBe(10.5);
    });

    it('should return absolute value of negative numbers', () => {
      expect(abs(-5)).toBe(5);
      expect(abs(-10.5)).toBe(10.5);
    });

    it('should return zero for zero', () => {
      expect(abs(0)).toBe(0);
    });
  });

  describe('round', () => {
    it('should round to nearest integer by default', () => {
      expect(round(4.4)).toBe(4);
      expect(round(4.5)).toBe(5);
      expect(round(4.6)).toBe(5);
    });

    it('should round to specified decimal places', () => {
      expect(round(3.14159, 2)).toBe(3.14);
      expect(round(3.14159, 3)).toBe(3.142);
      expect(round(3.14159, 4)).toBe(3.1416);
    });

    it('should handle negative numbers', () => {
      expect(round(-4.4)).toBe(-4);
      expect(round(-4.5)).toBe(-4);
      expect(round(-4.6)).toBe(-5);
      expect(round(-3.14159, 2)).toBe(-3.14);
    });

    it('should handle zero decimal places', () => {
      expect(round(4.7, 0)).toBe(5);
    });
  });

  describe('average', () => {
    it('should calculate average of positive numbers', () => {
      expect(average([1, 2, 3, 4, 5])).toBe(3);
      expect(average([10, 20, 30])).toBe(20);
    });

    it('should calculate average of negative numbers', () => {
      expect(average([-1, -2, -3])).toBe(-2);
    });

    it('should calculate average of mixed numbers', () => {
      expect(average([-5, 0, 5])).toBe(0);
      expect(average([1, -1, 2, -2])).toBe(0);
    });

    it('should handle single element array', () => {
      expect(average([5])).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(average([1.5, 2.5, 3.5])).toBeCloseTo(2.5);
    });

    it('should throw error for empty array', () => {
      expect(() => average([])).toThrow('Cannot calculate average of empty array');
    });
  });

  describe('max', () => {
    it('should find maximum in array of positive numbers', () => {
      expect(max([1, 5, 3, 9, 2])).toBe(9);
      expect(max([10, 20, 15])).toBe(20);
    });

    it('should find maximum in array of negative numbers', () => {
      expect(max([-5, -1, -10])).toBe(-1);
    });

    it('should find maximum in array of mixed numbers', () => {
      expect(max([-5, 0, 5, -10, 3])).toBe(5);
    });

    it('should handle single element array', () => {
      expect(max([42])).toBe(42);
    });

    it('should handle decimal numbers', () => {
      expect(max([1.1, 2.2, 1.9])).toBe(2.2);
    });

    it('should throw error for empty array', () => {
      expect(() => max([])).toThrow('Cannot find max of empty array');
    });
  });

  describe('min', () => {
    it('should find minimum in array of positive numbers', () => {
      expect(min([5, 1, 9, 3, 2])).toBe(1);
      expect(min([20, 10, 15])).toBe(10);
    });

    it('should find minimum in array of negative numbers', () => {
      expect(min([-1, -5, -10])).toBe(-10);
    });

    it('should find minimum in array of mixed numbers', () => {
      expect(min([5, 0, -5, 10, -3])).toBe(-5);
    });

    it('should handle single element array', () => {
      expect(min([42])).toBe(42);
    });

    it('should handle decimal numbers', () => {
      expect(min([2.2, 1.1, 1.9])).toBe(1.1);
    });

    it('should throw error for empty array', () => {
      expect(() => min([])).toThrow('Cannot find min of empty array');
    });
  });
});

describe('Calculator class', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('constructor', () => {
    it('should initialize with memory of zero', () => {
      expect(calculator.getMemory()).toBe(0);
    });
  });

  describe('add', () => {
    it('should add positive number to memory', () => {
      expect(calculator.add(5)).toBe(5);
      expect(calculator.getMemory()).toBe(5);
    });

    it('should accumulate multiple additions', () => {
      calculator.add(5);
      calculator.add(3);
      expect(calculator.add(2)).toBe(10);
      expect(calculator.getMemory()).toBe(10);
    });

    it('should add negative numbers', () => {
      calculator.add(10);
      expect(calculator.add(-3)).toBe(7);
    });

    it('should add decimal numbers', () => {
      calculator.add(1.5);
      expect(calculator.add(2.5)).toBeCloseTo(4);
    });
  });

  describe('subtract', () => {
    it('should subtract from memory', () => {
      calculator.add(10);
      expect(calculator.subtract(3)).toBe(7);
    });

    it('should allow negative memory values', () => {
      expect(calculator.subtract(5)).toBe(-5);
    });

    it('should accumulate multiple subtractions', () => {
      calculator.add(20);
      calculator.subtract(5);
      expect(calculator.subtract(3)).toBe(12);
    });

    it('should subtract negative numbers', () => {
      calculator.add(5);
      expect(calculator.subtract(-3)).toBe(8);
    });
  });

  describe('getMemory', () => {
    it('should return current memory value', () => {
      expect(calculator.getMemory()).toBe(0);
      calculator.add(10);
      expect(calculator.getMemory()).toBe(10);
      calculator.subtract(3);
      expect(calculator.getMemory()).toBe(7);
    });
  });

  describe('clear', () => {
    it('should reset memory to zero', () => {
      calculator.add(10);
      calculator.clear();
      expect(calculator.getMemory()).toBe(0);
    });

    it('should allow operations after clearing', () => {
      calculator.add(10);
      calculator.clear();
      expect(calculator.add(5)).toBe(5);
    });
  });

  describe('setMemory', () => {
    it('should set memory to specific value', () => {
      calculator.setMemory(42);
      expect(calculator.getMemory()).toBe(42);
    });

    it('should overwrite previous memory value', () => {
      calculator.add(10);
      calculator.setMemory(5);
      expect(calculator.getMemory()).toBe(5);
    });

    it('should allow setting negative values', () => {
      calculator.setMemory(-10);
      expect(calculator.getMemory()).toBe(-10);
    });

    it('should allow operations after setting memory', () => {
      calculator.setMemory(10);
      expect(calculator.add(5)).toBe(15);
    });
  });

  describe('complex operations', () => {
    it('should handle chain of operations', () => {
      calculator.add(10);
      calculator.add(5);
      calculator.subtract(3);
      calculator.add(8);
      expect(calculator.getMemory()).toBe(20);
    });

    it('should maintain state across multiple instances', () => {
      const calc1 = new Calculator();
      const calc2 = new Calculator();

      calc1.add(10);
      calc2.add(20);

      expect(calc1.getMemory()).toBe(10);
      expect(calc2.getMemory()).toBe(20);
    });
  });
});

describe('Edge cases and special scenarios', () => {
  describe('Infinity handling', () => {
    it('should handle Infinity in arithmetic operations', () => {
      expect(add(Infinity, 5)).toBe(Infinity);
      expect(multiply(Infinity, 2)).toBe(Infinity);
      expect(divide(5, Infinity)).toBe(0);
    });

    it('should handle -Infinity', () => {
      expect(add(-Infinity, 5)).toBe(-Infinity);
      expect(subtract(5, Infinity)).toBe(-Infinity);
    });
  });

  describe('NaN handling', () => {
    it('should propagate NaN in arithmetic operations', () => {
      expect(add(NaN, 5)).toBeNaN();
      expect(multiply(NaN, 2)).toBeNaN();
    });
  });

  describe('Very large numbers', () => {
    it('should handle very large numbers', () => {
      const large = Number.MAX_SAFE_INTEGER;
      expect(add(large, 0)).toBe(large);
      expect(multiply(large, 1)).toBe(large);
    });
  });

  describe('Very small numbers', () => {
    it('should handle very small numbers', () => {
      const small = Number.MIN_VALUE;
      expect(add(small, 0)).toBe(small);
      expect(multiply(small, 1)).toBe(small);
    });
  });
});
