import {
  capitalize,
  camelCase,
  snakeCase,
  kebabCase,
  truncate,
  reverse,
  isPalindrome,
  countWords,
  countVowels,
  countConsonants,
  removeWhitespace,
  padLeft,
  padRight,
  slugify,
  extractNumbers,
  maskEmail
} from './stringUtils';

describe('stringUtils', () => {
  describe('capitalize', () => {
    test('should capitalize first letter of lowercase word', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    test('should handle already capitalized word', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    test('should handle uppercase word', () => {
      expect(capitalize('HELLO')).toBe('Hello');
    });

    test('should handle empty string', () => {
      expect(capitalize('')).toBe('');
    });

    test('should handle single character', () => {
      expect(capitalize('a')).toBe('A');
    });

    test('should handle string with multiple words', () => {
      expect(capitalize('hello world')).toBe('Hello world');
    });
  });

  describe('camelCase', () => {
    test('should convert space-separated words to camelCase', () => {
      expect(camelCase('hello world')).toBe('helloWorld');
    });

    test('should convert multi-word string to camelCase', () => {
      expect(camelCase('hello world test')).toBe('helloWorldTest');
    });

    test('should handle already camelCased string', () => {
      expect(camelCase('helloWorld')).toBe('helloWorld');
    });

    test('should handle single word', () => {
      expect(camelCase('hello')).toBe('hello');
    });

    test('should handle PascalCase input', () => {
      expect(camelCase('HelloWorld')).toBe('helloWorld');
    });

    test('should handle multiple spaces', () => {
      expect(camelCase('hello   world')).toBe('helloWorld');
    });
  });

  describe('snakeCase', () => {
    test('should convert camelCase to snake_case', () => {
      expect(snakeCase('helloWorld')).toBe('hello_world');
    });

    test('should convert space-separated words to snake_case', () => {
      expect(snakeCase('hello world')).toBe('hello_world');
    });

    test('should convert PascalCase to snake_case', () => {
      expect(snakeCase('HelloWorld')).toBe('hello_world');
    });

    test('should handle already snake_case string', () => {
      expect(snakeCase('hello_world')).toBe('hello_world');
    });

    test('should handle single word', () => {
      expect(snakeCase('hello')).toBe('hello');
    });

    test('should handle multiple spaces', () => {
      expect(snakeCase('hello   world')).toBe('hello_world');
    });
  });

  describe('kebabCase', () => {
    test('should convert camelCase to kebab-case', () => {
      expect(kebabCase('helloWorld')).toBe('hello-world');
    });

    test('should convert space-separated words to kebab-case', () => {
      expect(kebabCase('hello world')).toBe('hello-world');
    });

    test('should convert PascalCase to kebab-case', () => {
      expect(kebabCase('HelloWorld')).toBe('hello-world');
    });

    test('should handle already kebab-case string', () => {
      expect(kebabCase('hello-world')).toBe('hello-world');
    });

    test('should handle single word', () => {
      expect(kebabCase('hello')).toBe('hello');
    });

    test('should handle multiple spaces', () => {
      expect(kebabCase('hello   world')).toBe('hello-world');
    });
  });

  describe('truncate', () => {
    test('should truncate string longer than maxLength', () => {
      expect(truncate('hello world', 8)).toBe('hello...');
    });

    test('should not truncate string shorter than maxLength', () => {
      expect(truncate('hello', 10)).toBe('hello');
    });

    test('should handle string equal to maxLength', () => {
      expect(truncate('hello', 5)).toBe('hello');
    });

    test('should use custom suffix', () => {
      expect(truncate('hello world', 8, '***')).toBe('hello***');
    });

    test('should handle empty string', () => {
      expect(truncate('', 5)).toBe('');
    });

    test('should account for suffix length', () => {
      expect(truncate('hello world', 10)).toBe('hello w...');
    });
  });

  describe('reverse', () => {
    test('should reverse string', () => {
      expect(reverse('hello')).toBe('olleh');
    });

    test('should handle empty string', () => {
      expect(reverse('')).toBe('');
    });

    test('should handle single character', () => {
      expect(reverse('a')).toBe('a');
    });

    test('should handle string with spaces', () => {
      expect(reverse('hello world')).toBe('dlrow olleh');
    });

    test('should handle palindrome', () => {
      expect(reverse('racecar')).toBe('racecar');
    });
  });

  describe('isPalindrome', () => {
    test('should return true for simple palindrome', () => {
      expect(isPalindrome('racecar')).toBe(true);
    });

    test('should return true for palindrome with spaces', () => {
      expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
    });

    test('should return true for palindrome with mixed case', () => {
      expect(isPalindrome('RaceCar')).toBe(true);
    });

    test('should return true for palindrome with punctuation', () => {
      expect(isPalindrome('A man, a plan, a canal: Panama!')).toBe(true);
    });

    test('should return false for non-palindrome', () => {
      expect(isPalindrome('hello')).toBe(false);
    });

    test('should return true for single character', () => {
      expect(isPalindrome('a')).toBe(true);
    });

    test('should return true for empty string', () => {
      expect(isPalindrome('')).toBe(true);
    });

    test('should return true for numeric palindrome', () => {
      expect(isPalindrome('12321')).toBe(true);
    });
  });

  describe('countWords', () => {
    test('should count words in simple sentence', () => {
      expect(countWords('hello world')).toBe(2);
    });

    test('should count words with multiple spaces', () => {
      expect(countWords('hello   world   test')).toBe(3);
    });

    test('should return 0 for empty string', () => {
      expect(countWords('')).toBe(0);
    });

    test('should return 0 for whitespace only', () => {
      expect(countWords('   ')).toBe(0);
    });

    test('should count single word', () => {
      expect(countWords('hello')).toBe(1);
    });

    test('should handle leading and trailing spaces', () => {
      expect(countWords('  hello world  ')).toBe(2);
    });

    test('should count words with tabs and newlines', () => {
      expect(countWords('hello\tworld\ntest')).toBe(3);
    });
  });

  describe('countVowels', () => {
    test('should count vowels in simple word', () => {
      expect(countVowels('hello')).toBe(2);
    });

    test('should count vowels in sentence', () => {
      expect(countVowels('hello world')).toBe(3);
    });

    test('should handle uppercase vowels', () => {
      expect(countVowels('HELLO')).toBe(2);
    });

    test('should handle mixed case', () => {
      expect(countVowels('HeLLo')).toBe(2);
    });

    test('should return 0 for no vowels', () => {
      expect(countVowels('xyz')).toBe(0);
    });

    test('should return 0 for empty string', () => {
      expect(countVowels('')).toBe(0);
    });

    test('should count all vowels', () => {
      expect(countVowels('aeiou')).toBe(5);
    });
  });

  describe('countConsonants', () => {
    test('should count consonants in simple word', () => {
      expect(countConsonants('hello')).toBe(3);
    });

    test('should count consonants in sentence', () => {
      expect(countConsonants('hello world')).toBe(7);
    });

    test('should handle uppercase consonants', () => {
      expect(countConsonants('HELLO')).toBe(3);
    });

    test('should handle mixed case', () => {
      expect(countConsonants('HeLLo')).toBe(3);
    });

    test('should return 0 for no consonants', () => {
      expect(countConsonants('aeiou')).toBe(0);
    });

    test('should return 0 for empty string', () => {
      expect(countConsonants('')).toBe(0);
    });

    test('should not count numbers or special characters', () => {
      expect(countConsonants('hello123!!!')).toBe(3);
    });
  });

  describe('removeWhitespace', () => {
    test('should remove all spaces', () => {
      expect(removeWhitespace('hello world')).toBe('helloworld');
    });

    test('should remove multiple spaces', () => {
      expect(removeWhitespace('hello   world')).toBe('helloworld');
    });

    test('should remove tabs and newlines', () => {
      expect(removeWhitespace('hello\tworld\ntest')).toBe('helloworldtest');
    });

    test('should handle string with no whitespace', () => {
      expect(removeWhitespace('hello')).toBe('hello');
    });

    test('should handle empty string', () => {
      expect(removeWhitespace('')).toBe('');
    });

    test('should handle string with only whitespace', () => {
      expect(removeWhitespace('   ')).toBe('');
    });
  });

  describe('padLeft', () => {
    test('should pad string with spaces on left', () => {
      expect(padLeft('hello', 10)).toBe('     hello');
    });

    test('should not pad if string is already long enough', () => {
      expect(padLeft('hello', 5)).toBe('hello');
    });

    test('should pad with custom character', () => {
      expect(padLeft('hello', 10, '*')).toBe('*****hello');
    });

    test('should handle empty string', () => {
      expect(padLeft('', 5)).toBe('     ');
    });

    test('should handle zero-length padding', () => {
      expect(padLeft('hello', 0)).toBe('hello');
    });

    test('should pad with multiple character repeats', () => {
      expect(padLeft('hi', 6, '0')).toBe('0000hi');
    });
  });

  describe('padRight', () => {
    test('should pad string with spaces on right', () => {
      expect(padRight('hello', 10)).toBe('hello     ');
    });

    test('should not pad if string is already long enough', () => {
      expect(padRight('hello', 5)).toBe('hello');
    });

    test('should pad with custom character', () => {
      expect(padRight('hello', 10, '*')).toBe('hello*****');
    });

    test('should handle empty string', () => {
      expect(padRight('', 5)).toBe('     ');
    });

    test('should handle zero-length padding', () => {
      expect(padRight('hello', 0)).toBe('hello');
    });

    test('should pad with multiple character repeats', () => {
      expect(padRight('hi', 6, '0')).toBe('hi0000');
    });
  });

  describe('slugify', () => {
    test('should convert string to slug', () => {
      expect(slugify('Hello World')).toBe('hello-world');
    });

    test('should remove special characters', () => {
      expect(slugify('Hello, World!')).toBe('hello-world');
    });

    test('should handle multiple spaces', () => {
      expect(slugify('hello   world')).toBe('hello-world');
    });

    test('should handle underscores', () => {
      expect(slugify('hello_world')).toBe('hello-world');
    });

    test('should handle existing hyphens', () => {
      expect(slugify('hello-world')).toBe('hello-world');
    });

    test('should remove leading and trailing hyphens', () => {
      expect(slugify('-hello world-')).toBe('hello-world');
    });

    test('should handle empty string', () => {
      expect(slugify('')).toBe('');
    });

    test('should trim whitespace', () => {
      expect(slugify('  hello world  ')).toBe('hello-world');
    });

    test('should handle mixed special characters', () => {
      expect(slugify('Hello @ World #123')).toBe('hello-world-123');
    });
  });

  describe('extractNumbers', () => {
    test('should extract numbers from string', () => {
      expect(extractNumbers('abc123def456')).toEqual([123, 456]);
    });

    test('should handle negative numbers', () => {
      expect(extractNumbers('temperature is -5 degrees')).toEqual([-5]);
    });

    test('should handle decimal numbers', () => {
      expect(extractNumbers('pi is 3.14')).toEqual([3.14]);
    });

    test('should return empty array for no numbers', () => {
      expect(extractNumbers('no numbers here')).toEqual([]);
    });

    test('should handle string with only numbers', () => {
      expect(extractNumbers('123')).toEqual([123]);
    });

    test('should handle empty string', () => {
      expect(extractNumbers('')).toEqual([]);
    });

    test('should handle multiple decimal numbers', () => {
      expect(extractNumbers('1.5 and 2.7 and 3.9')).toEqual([1.5, 2.7, 3.9]);
    });

    test('should handle zero', () => {
      expect(extractNumbers('count is 0')).toEqual([0]);
    });
  });

  describe('maskEmail', () => {
    test('should mask email with 3+ character local part', () => {
      expect(maskEmail('john@example.com')).toBe('j**n@example.com');
    });

    test('should mask long email address', () => {
      expect(maskEmail('johndoe@example.com')).toBe('j*****e@example.com');
    });

    test('should handle 2-character local part', () => {
      expect(maskEmail('ab@example.com')).toBe('ab@example.com');
    });

    test('should handle 1-character local part', () => {
      expect(maskEmail('a@example.com')).toBe('a@example.com');
    });

    test('should return original if no @ sign', () => {
      expect(maskEmail('notanemail')).toBe('notanemail');
    });

    test('should return original if no domain', () => {
      expect(maskEmail('user@')).toBe('user@');
    });

    test('should return original if no local part', () => {
      expect(maskEmail('@example.com')).toBe('@example.com');
    });

    test('should handle complex domain', () => {
      expect(maskEmail('user@mail.example.co.uk')).toBe('u**r@mail.example.co.uk');
    });
  });
});
