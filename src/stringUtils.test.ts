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
    test('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    test('should lowercase rest of the string', () => {
      expect(capitalize('hELLO')).toBe('Hello');
      expect(capitalize('HELLO')).toBe('Hello');
    });

    test('should handle empty string', () => {
      expect(capitalize('')).toBe('');
    });

    test('should handle single character', () => {
      expect(capitalize('a')).toBe('A');
      expect(capitalize('A')).toBe('A');
    });

    test('should handle strings with spaces', () => {
      expect(capitalize('hello world')).toBe('Hello world');
    });
  });

  describe('camelCase', () => {
    test('should convert to camelCase', () => {
      expect(camelCase('hello world')).toBe('helloWorld');
      expect(camelCase('Hello World')).toBe('helloWorld');
    });

    test('should handle already camelCase strings', () => {
      expect(camelCase('helloWorld')).toBe('helloWorld');
    });

    test('should handle multiple spaces', () => {
      expect(camelCase('hello  world  test')).toBe('helloWorldTest');
    });

    test('should handle single word', () => {
      expect(camelCase('hello')).toBe('hello');
    });
  });

  describe('snakeCase', () => {
    test('should convert to snake_case', () => {
      expect(snakeCase('helloWorld')).toBe('hello_world');
      expect(snakeCase('HelloWorld')).toBe('hello_world');
    });

    test('should handle spaces', () => {
      expect(snakeCase('hello world')).toBe('hello_world');
      expect(snakeCase('Hello World')).toBe('hello_world');
    });

    test('should handle already snake_case strings', () => {
      expect(snakeCase('hello_world')).toBe('hello_world');
    });

    test('should handle multiple spaces', () => {
      expect(snakeCase('hello  world')).toBe('hello__world');
    });

    test('should handle single word', () => {
      expect(snakeCase('hello')).toBe('hello');
    });
  });

  describe('kebabCase', () => {
    test('should convert to kebab-case', () => {
      expect(kebabCase('helloWorld')).toBe('hello-world');
      expect(kebabCase('HelloWorld')).toBe('hello-world');
    });

    test('should handle spaces', () => {
      expect(kebabCase('hello world')).toBe('hello-world');
      expect(kebabCase('Hello World')).toBe('hello-world');
    });

    test('should handle already kebab-case strings', () => {
      expect(kebabCase('hello-world')).toBe('hello-world');
    });

    test('should handle multiple spaces', () => {
      expect(kebabCase('hello  world')).toBe('hello--world');
    });

    test('should handle single word', () => {
      expect(kebabCase('hello')).toBe('hello');
    });
  });

  describe('truncate', () => {
    test('should truncate string longer than maxLength', () => {
      expect(truncate('hello world', 8)).toBe('hello...');
    });

    test('should not truncate string shorter than maxLength', () => {
      expect(truncate('hello', 10)).toBe('hello');
    });

    test('should not truncate string equal to maxLength', () => {
      expect(truncate('hello', 5)).toBe('hello');
    });

    test('should use custom suffix', () => {
      expect(truncate('hello world', 8, '---')).toBe('hello---');
    });

    test('should handle empty string', () => {
      expect(truncate('', 5)).toBe('');
    });

    test('should account for suffix length', () => {
      expect(truncate('hello world', 8, '...')).toBe('hello...');
    });
  });

  describe('reverse', () => {
    test('should reverse string', () => {
      expect(reverse('hello')).toBe('olleh');
      expect(reverse('world')).toBe('dlrow');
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
  });

  describe('isPalindrome', () => {
    test('should identify palindromes', () => {
      expect(isPalindrome('racecar')).toBe(true);
      expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
      expect(isPalindrome('Was it a car or a cat I saw')).toBe(true);
    });

    test('should identify non-palindromes', () => {
      expect(isPalindrome('hello')).toBe(false);
      expect(isPalindrome('world')).toBe(false);
    });

    test('should be case insensitive', () => {
      expect(isPalindrome('RaceCar')).toBe(true);
      expect(isPalindrome('Racecar')).toBe(true);
    });

    test('should ignore non-alphanumeric characters', () => {
      expect(isPalindrome('race-car')).toBe(true);
      expect(isPalindrome('race car')).toBe(true);
    });

    test('should handle empty string', () => {
      expect(isPalindrome('')).toBe(true);
    });

    test('should handle single character', () => {
      expect(isPalindrome('a')).toBe(true);
    });
  });

  describe('countWords', () => {
    test('should count words', () => {
      expect(countWords('hello world')).toBe(2);
      expect(countWords('one two three')).toBe(3);
    });

    test('should handle single word', () => {
      expect(countWords('hello')).toBe(1);
    });

    test('should handle empty string', () => {
      expect(countWords('')).toBe(0);
    });

    test('should handle string with only spaces', () => {
      expect(countWords('   ')).toBe(0);
    });

    test('should handle multiple spaces', () => {
      expect(countWords('hello  world')).toBe(2);
      expect(countWords('  hello  world  ')).toBe(2);
    });
  });

  describe('countVowels', () => {
    test('should count vowels', () => {
      expect(countVowels('hello')).toBe(2); // e, o
      expect(countVowels('aeiou')).toBe(5);
    });

    test('should be case insensitive', () => {
      expect(countVowels('HELLO')).toBe(2);
      expect(countVowels('AEiOu')).toBe(5);
    });

    test('should return zero for no vowels', () => {
      expect(countVowels('xyz')).toBe(0);
      expect(countVowels('bcdfg')).toBe(0);
    });

    test('should handle empty string', () => {
      expect(countVowels('')).toBe(0);
    });

    test('should handle strings with numbers and special characters', () => {
      expect(countVowels('hello123')).toBe(2);
      expect(countVowels('h!e@l#l$o')).toBe(2);
    });
  });

  describe('countConsonants', () => {
    test('should count consonants', () => {
      expect(countConsonants('hello')).toBe(3); // h, l, l
      expect(countConsonants('bcdfg')).toBe(5);
    });

    test('should be case insensitive', () => {
      expect(countConsonants('HELLO')).toBe(3);
      expect(countConsonants('BcDfG')).toBe(5);
    });

    test('should return zero for no consonants', () => {
      expect(countConsonants('aeiou')).toBe(0);
    });

    test('should handle empty string', () => {
      expect(countConsonants('')).toBe(0);
    });

    test('should handle strings with numbers and special characters', () => {
      expect(countConsonants('hello123')).toBe(3);
      expect(countConsonants('h!e@l#l$o')).toBe(3);
    });
  });

  describe('removeWhitespace', () => {
    test('should remove all whitespace', () => {
      expect(removeWhitespace('hello world')).toBe('helloworld');
      expect(removeWhitespace('hello  world  test')).toBe('helloworldtest');
    });

    test('should handle string without whitespace', () => {
      expect(removeWhitespace('hello')).toBe('hello');
    });

    test('should handle empty string', () => {
      expect(removeWhitespace('')).toBe('');
    });

    test('should remove tabs and newlines', () => {
      expect(removeWhitespace('hello\tworld\n')).toBe('helloworld');
    });
  });

  describe('padLeft', () => {
    test('should pad string on the left', () => {
      expect(padLeft('hello', 10)).toBe('     hello');
    });

    test('should use custom padding character', () => {
      expect(padLeft('hello', 10, '*')).toBe('*****hello');
    });

    test('should not pad if string is already long enough', () => {
      expect(padLeft('hello', 5)).toBe('hello');
      expect(padLeft('hello', 3)).toBe('hello');
    });

    test('should handle empty string', () => {
      expect(padLeft('', 5)).toBe('     ');
      expect(padLeft('', 5, '*')).toBe('*****');
    });
  });

  describe('padRight', () => {
    test('should pad string on the right', () => {
      expect(padRight('hello', 10)).toBe('hello     ');
    });

    test('should use custom padding character', () => {
      expect(padRight('hello', 10, '*')).toBe('hello*****');
    });

    test('should not pad if string is already long enough', () => {
      expect(padRight('hello', 5)).toBe('hello');
      expect(padRight('hello', 3)).toBe('hello');
    });

    test('should handle empty string', () => {
      expect(padRight('', 5)).toBe('     ');
      expect(padRight('', 5, '*')).toBe('*****');
    });
  });

  describe('slugify', () => {
    test('should convert to slug format', () => {
      expect(slugify('Hello World')).toBe('hello-world');
      expect(slugify('Hello World Test')).toBe('hello-world-test');
    });

    test('should remove special characters', () => {
      expect(slugify('Hello, World!')).toBe('hello-world');
      expect(slugify('Hello@World#Test')).toBe('helloworldtest');
    });

    test('should handle multiple spaces', () => {
      expect(slugify('hello  world')).toBe('hello-world');
    });

    test('should trim leading and trailing dashes', () => {
      expect(slugify('  hello world  ')).toBe('hello-world');
    });

    test('should handle underscores', () => {
      expect(slugify('hello_world')).toBe('hello-world');
    });

    test('should collapse multiple dashes', () => {
      expect(slugify('hello---world')).toBe('hello-world');
    });

    test('should handle empty string', () => {
      expect(slugify('')).toBe('');
    });
  });

  describe('extractNumbers', () => {
    test('should extract numbers from string', () => {
      expect(extractNumbers('hello 123 world 456')).toEqual([123, 456]);
    });

    test('should extract negative numbers', () => {
      expect(extractNumbers('temp is -5 degrees')).toEqual([-5]);
    });

    test('should extract decimal numbers', () => {
      expect(extractNumbers('price is 19.99')).toEqual([19.99]);
    });

    test('should return empty array when no numbers', () => {
      expect(extractNumbers('hello world')).toEqual([]);
    });

    test('should handle multiple number formats', () => {
      expect(extractNumbers('values: 10, -20, 3.14')).toEqual([10, -20, 3.14]);
    });

    test('should handle empty string', () => {
      expect(extractNumbers('')).toEqual([]);
    });
  });

  describe('maskEmail', () => {
    test('should mask email local part', () => {
      expect(maskEmail('test@example.com')).toBe('t**t@example.com');
      expect(maskEmail('john.doe@example.com')).toBe('j******e@example.com');
    });

    test('should handle short local parts', () => {
      expect(maskEmail('ab@example.com')).toBe('ab@example.com');
      expect(maskEmail('a@example.com')).toBe('a@example.com');
    });

    test('should handle three character local parts', () => {
      expect(maskEmail('abc@example.com')).toBe('a*c@example.com');
    });

    test('should return original string if invalid format', () => {
      expect(maskEmail('invalid')).toBe('invalid');
      expect(maskEmail('@example.com')).toBe('@example.com');
      expect(maskEmail('test@')).toBe('test@');
    });

    test('should not mask domain part', () => {
      expect(maskEmail('test@example.com')).toContain('@example.com');
    });
  });
});
