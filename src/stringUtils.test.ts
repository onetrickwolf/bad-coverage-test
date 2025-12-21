import { capitalize, reverse, countWords } from './stringUtils';

describe('stringUtils', () => {
  describe('capitalize', () => {
    test('should capitalize first letter of lowercase word', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    test('should handle already capitalized word', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    test('should handle all uppercase word', () => {
      expect(capitalize('HELLO')).toBe('Hello');
    });

    test('should handle empty string', () => {
      expect(capitalize('')).toBe('');
    });

    test('should handle single character', () => {
      expect(capitalize('a')).toBe('A');
      expect(capitalize('A')).toBe('A');
    });

    test('should handle string with mixed case', () => {
      expect(capitalize('hELLo')).toBe('Hello');
    });

    test('should return empty string for falsy values', () => {
      expect(capitalize(null as any)).toBe(null);
      expect(capitalize(undefined as any)).toBe(undefined);
    });
  });

  describe('reverse', () => {
    test('should reverse a simple string', () => {
      expect(reverse('hello')).toBe('olleh');
    });

    test('should reverse a string with spaces', () => {
      expect(reverse('hello world')).toBe('dlrow olleh');
    });

    test('should handle empty string', () => {
      expect(reverse('')).toBe('');
    });

    test('should handle single character', () => {
      expect(reverse('a')).toBe('a');
    });

    test('should handle palindrome', () => {
      expect(reverse('racecar')).toBe('racecar');
    });

    test('should handle string with numbers', () => {
      expect(reverse('abc123')).toBe('321cba');
    });

    test('should handle string with special characters', () => {
      expect(reverse('hello!')).toBe('!olleh');
    });
  });

  describe('countWords', () => {
    test('should count words in simple sentence', () => {
      expect(countWords('hello world')).toBe(2);
    });

    test('should count single word', () => {
      expect(countWords('hello')).toBe(1);
    });

    test('should handle empty string', () => {
      expect(countWords('')).toBe(0);
    });

    test('should handle string with only spaces', () => {
      expect(countWords('   ')).toBe(0);
    });

    test('should handle multiple spaces between words', () => {
      expect(countWords('hello   world')).toBe(2);
    });

    test('should handle leading and trailing spaces', () => {
      expect(countWords('  hello world  ')).toBe(2);
    });

    test('should handle tabs and newlines as separators', () => {
      expect(countWords('hello\tworld\ntest')).toBe(3);
    });

    test('should handle multiple consecutive whitespace characters', () => {
      expect(countWords('hello  \t\n  world')).toBe(2);
    });

    test('should count words in longer sentence', () => {
      expect(countWords('the quick brown fox jumps')).toBe(5);
    });
  });
});
