import { capitalize } from './stringUtils';

describe('stringUtils', () => {
  test('capitalize should capitalize first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
  });
});
