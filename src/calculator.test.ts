import { Calculator } from './calculator';

describe('Calculator', () => {
  const calc = new Calculator();

  test('add should return sum of two numbers', () => {
    expect(calc.add(2, 3)).toBe(5);
  });
});
