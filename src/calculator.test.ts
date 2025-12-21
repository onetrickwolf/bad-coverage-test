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

    test('should return sum of two negative numbers', () => {
      expect(calc.add(-2, -3)).toBe(-5);
    });

    test('should return sum with zero', () => {
      expect(calc.add(5, 0)).toBe(5);
      expect(calc.add(0, 5)).toBe(5);
    });

    test('should handle decimal numbers', () => {
      expect(calc.add(1.5, 2.3)).toBeCloseTo(3.8);
    });
  });

  describe('subtract', () => {
    test('should return difference of two positive numbers', () => {
      expect(calc.subtract(5, 3)).toBe(2);
    });

    test('should return difference with negative result', () => {
      expect(calc.subtract(3, 5)).toBe(-2);
    });

    test('should return difference with negative numbers', () => {
      expect(calc.subtract(-5, -3)).toBe(-2);
      expect(calc.subtract(-3, -5)).toBe(2);
    });

    test('should handle subtraction with zero', () => {
      expect(calc.subtract(5, 0)).toBe(5);
      expect(calc.subtract(0, 5)).toBe(-5);
    });

    test('should handle decimal numbers', () => {
      expect(calc.subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });
  });

  describe('divide', () => {
    test('should return quotient of two positive numbers', () => {
      expect(calc.divide(6, 3)).toBe(2);
    });

    test('should return quotient with negative numbers', () => {
      expect(calc.divide(-6, 3)).toBe(-2);
      expect(calc.divide(6, -3)).toBe(-2);
      expect(calc.divide(-6, -3)).toBe(2);
    });

    test('should handle decimal results', () => {
      expect(calc.divide(5, 2)).toBe(2.5);
    });

    test('should handle division by one', () => {
      expect(calc.divide(5, 1)).toBe(5);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => calc.divide(5, 0)).toThrow('Cannot divide by zero');
    });

    test('should throw error when dividing zero by zero', () => {
      expect(() => calc.divide(0, 0)).toThrow('Cannot divide by zero');
    });
  });
});
