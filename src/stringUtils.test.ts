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
  maskEmail,
} from './stringUtils';

describe('stringUtils', () => {
  describe('capitalize', () => {
    it('should capitalize the first letter of a string', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    it('should lowercase the rest of the string', () => {
      expect(capitalize('hELLO')).toBe('Hello');
      expect(capitalize('HELLO')).toBe('Hello');
    });

    it('should handle single character strings', () => {
      expect(capitalize('a')).toBe('A');
    });

    it('should return empty string for empty input', () => {
      expect(capitalize('')).toBe('');
    });

    it('should handle strings with spaces', () => {
      expect(capitalize('hello world')).toBe('Hello world');
    });

    it('should handle strings starting with numbers', () => {
      expect(capitalize('123abc')).toBe('123abc');
    });
  });

  describe('camelCase', () => {
    it('should convert space-separated words to camelCase', () => {
      expect(camelCase('hello world')).toBe('helloWorld');
    });

    it('should convert multiple words to camelCase', () => {
      expect(camelCase('hello world foo bar')).toBe('helloWorldFooBar');
    });

    it('should handle already camelCased strings', () => {
      expect(camelCase('helloWorld')).toBe('helloWorld');
    });

    it('should handle PascalCase strings', () => {
      expect(camelCase('HelloWorld')).toBe('helloWorld');
    });

    it('should handle single words', () => {
      expect(camelCase('hello')).toBe('hello');
    });

    it('should handle strings with multiple spaces', () => {
      expect(camelCase('hello   world')).toBe('helloWorld');
    });

    it('should handle empty strings', () => {
      expect(camelCase('')).toBe('');
    });
  });

  describe('snakeCase', () => {
    it('should convert space-separated words to snake_case', () => {
      expect(snakeCase('hello world')).toBe('hello_world');
    });

    it('should convert camelCase to snake_case', () => {
      expect(snakeCase('helloWorld')).toBe('hello_world');
    });

    it('should convert PascalCase to snake_case', () => {
      expect(snakeCase('HelloWorld')).toBe('hello_world');
    });

    it('should handle strings with multiple spaces', () => {
      expect(snakeCase('hello   world')).toBe('hello___world');
    });

    it('should handle already snake_cased strings', () => {
      expect(snakeCase('hello_world')).toBe('hello_world');
    });

    it('should handle empty strings', () => {
      expect(snakeCase('')).toBe('');
    });

    it('should handle complex mixed case', () => {
      expect(snakeCase('helloWorldFooBar')).toBe('hello_world_foo_bar');
    });
  });

  describe('kebabCase', () => {
    it('should convert space-separated words to kebab-case', () => {
      expect(kebabCase('hello world')).toBe('hello-world');
    });

    it('should convert camelCase to kebab-case', () => {
      expect(kebabCase('helloWorld')).toBe('hello-world');
    });

    it('should convert PascalCase to kebab-case', () => {
      expect(kebabCase('HelloWorld')).toBe('hello-world');
    });

    it('should handle strings with multiple spaces', () => {
      expect(kebabCase('hello   world')).toBe('hello---world');
    });

    it('should handle already kebab-cased strings', () => {
      expect(kebabCase('hello-world')).toBe('hello-world');
    });

    it('should handle empty strings', () => {
      expect(kebabCase('')).toBe('');
    });

    it('should handle complex mixed case', () => {
      expect(kebabCase('helloWorldFooBar')).toBe('hello-world-foo-bar');
    });
  });

  describe('truncate', () => {
    it('should truncate string longer than maxLength', () => {
      expect(truncate('hello world', 8)).toBe('hello...');
    });

    it('should return original string if shorter than maxLength', () => {
      expect(truncate('hello', 10)).toBe('hello');
    });

    it('should return original string if equal to maxLength', () => {
      expect(truncate('hello', 5)).toBe('hello');
    });

    it('should use custom suffix', () => {
      expect(truncate('hello world', 8, '…')).toBe('hello w…');
    });

    it('should handle empty suffix', () => {
      expect(truncate('hello world', 5, '')).toBe('hello');
    });

    it('should handle maxLength smaller than suffix', () => {
      expect(truncate('hello world', 2)).toBe('');
    });

    it('should handle empty strings', () => {
      expect(truncate('', 5)).toBe('');
    });

    it('should account for suffix length in truncation', () => {
      expect(truncate('hello world', 10, '...')).toBe('hello w...');
    });
  });

  describe('reverse', () => {
    it('should reverse a string', () => {
      expect(reverse('hello')).toBe('olleh');
    });

    it('should handle single character strings', () => {
      expect(reverse('a')).toBe('a');
    });

    it('should handle empty strings', () => {
      expect(reverse('')).toBe('');
    });

    it('should handle strings with spaces', () => {
      expect(reverse('hello world')).toBe('dlrow olleh');
    });

    it('should handle palindromes', () => {
      expect(reverse('racecar')).toBe('racecar');
    });

    it('should handle special characters', () => {
      expect(reverse('hello!')).toBe('!olleh');
    });
  });

  describe('isPalindrome', () => {
    it('should return true for palindromes', () => {
      expect(isPalindrome('racecar')).toBe(true);
    });

    it('should return true for palindromes with mixed case', () => {
      expect(isPalindrome('RaceCar')).toBe(true);
    });

    it('should return true for palindromes with spaces', () => {
      expect(isPalindrome('race car')).toBe(true);
    });

    it('should return true for palindromes with punctuation', () => {
      expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
    });

    it('should return false for non-palindromes', () => {
      expect(isPalindrome('hello')).toBe(false);
    });

    it('should return true for single characters', () => {
      expect(isPalindrome('a')).toBe(true);
    });

    it('should return true for empty strings', () => {
      expect(isPalindrome('')).toBe(true);
    });

    it('should return true for numeric palindromes', () => {
      expect(isPalindrome('12321')).toBe(true);
    });

    it('should handle mixed alphanumeric palindromes', () => {
      expect(isPalindrome('1a2b2a1')).toBe(true);
    });
  });

  describe('countWords', () => {
    it('should count words in a string', () => {
      expect(countWords('hello world')).toBe(2);
    });

    it('should handle single words', () => {
      expect(countWords('hello')).toBe(1);
    });

    it('should return 0 for empty strings', () => {
      expect(countWords('')).toBe(0);
    });

    it('should return 0 for whitespace-only strings', () => {
      expect(countWords('   ')).toBe(0);
    });

    it('should handle multiple spaces between words', () => {
      expect(countWords('hello   world   foo')).toBe(3);
    });

    it('should handle leading and trailing spaces', () => {
      expect(countWords('  hello world  ')).toBe(2);
    });

    it('should handle tabs and newlines', () => {
      expect(countWords('hello\tworld\nfoo')).toBe(3);
    });
  });

  describe('countVowels', () => {
    it('should count vowels in a string', () => {
      expect(countVowels('hello')).toBe(2);
    });

    it('should handle strings with no vowels', () => {
      expect(countVowels('xyz')).toBe(0);
    });

    it('should handle empty strings', () => {
      expect(countVowels('')).toBe(0);
    });

    it('should handle uppercase vowels', () => {
      expect(countVowels('HELLO')).toBe(2);
    });

    it('should handle mixed case', () => {
      expect(countVowels('HeLLo WoRLd')).toBe(3);
    });

    it('should count all vowel types', () => {
      expect(countVowels('aeiou')).toBe(5);
      expect(countVowels('AEIOU')).toBe(5);
    });

    it('should handle strings with numbers and special characters', () => {
      expect(countVowels('hello123!@#')).toBe(2);
    });
  });

  describe('countConsonants', () => {
    it('should count consonants in a string', () => {
      expect(countConsonants('hello')).toBe(3);
    });

    it('should handle strings with no consonants', () => {
      expect(countConsonants('aeiou')).toBe(0);
    });

    it('should handle empty strings', () => {
      expect(countConsonants('')).toBe(0);
    });

    it('should handle uppercase consonants', () => {
      expect(countConsonants('HELLO')).toBe(3);
    });

    it('should handle mixed case', () => {
      expect(countConsonants('HeLLo WoRLd')).toBe(7);
    });

    it('should count all consonant types', () => {
      expect(countConsonants('bcdfghjklmnpqrstvwxyz')).toBe(21);
    });

    it('should handle strings with numbers and special characters', () => {
      expect(countConsonants('hello123!@#')).toBe(3);
    });

    it('should ignore spaces', () => {
      expect(countConsonants('hello world')).toBe(7);
    });
  });

  describe('removeWhitespace', () => {
    it('should remove all whitespace from a string', () => {
      expect(removeWhitespace('hello world')).toBe('helloworld');
    });

    it('should handle strings with no whitespace', () => {
      expect(removeWhitespace('hello')).toBe('hello');
    });

    it('should handle empty strings', () => {
      expect(removeWhitespace('')).toBe('');
    });

    it('should remove multiple spaces', () => {
      expect(removeWhitespace('hello   world')).toBe('helloworld');
    });

    it('should remove tabs and newlines', () => {
      expect(removeWhitespace('hello\tworld\nfoo')).toBe('helloworldfoo');
    });

    it('should remove leading and trailing whitespace', () => {
      expect(removeWhitespace('  hello world  ')).toBe('helloworld');
    });

    it('should handle whitespace-only strings', () => {
      expect(removeWhitespace('   ')).toBe('');
    });
  });

  describe('padLeft', () => {
    it('should pad string to the left with spaces', () => {
      expect(padLeft('hello', 10)).toBe('     hello');
    });

    it('should return original string if already at target length', () => {
      expect(padLeft('hello', 5)).toBe('hello');
    });

    it('should return original string if longer than target length', () => {
      expect(padLeft('hello', 3)).toBe('hello');
    });

    it('should use custom padding character', () => {
      expect(padLeft('hello', 10, '0')).toBe('00000hello');
    });

    it('should handle empty strings', () => {
      expect(padLeft('', 5)).toBe('     ');
    });

    it('should handle multi-character padding strings', () => {
      expect(padLeft('hello', 10, 'ab')).toBe('abababhello');
    });

    it('should pad to exactly target length', () => {
      expect(padLeft('hi', 5, 'x')).toBe('xxxhi');
    });
  });

  describe('padRight', () => {
    it('should pad string to the right with spaces', () => {
      expect(padRight('hello', 10)).toBe('hello     ');
    });

    it('should return original string if already at target length', () => {
      expect(padRight('hello', 5)).toBe('hello');
    });

    it('should return original string if longer than target length', () => {
      expect(padRight('hello', 3)).toBe('hello');
    });

    it('should use custom padding character', () => {
      expect(padRight('hello', 10, '0')).toBe('hello00000');
    });

    it('should handle empty strings', () => {
      expect(padRight('', 5)).toBe('     ');
    });

    it('should handle multi-character padding strings', () => {
      expect(padRight('hello', 10, 'ab')).toBe('helloababab');
    });

    it('should pad to exactly target length', () => {
      expect(padRight('hi', 5, 'x')).toBe('hixxx');
    });
  });

  describe('slugify', () => {
    it('should convert string to slug format', () => {
      expect(slugify('Hello World')).toBe('hello-world');
    });

    it('should handle strings with special characters', () => {
      expect(slugify('Hello, World!')).toBe('hello-world');
    });

    it('should handle strings with multiple spaces', () => {
      expect(slugify('hello   world')).toBe('hello-world');
    });

    it('should handle strings with underscores', () => {
      expect(slugify('hello_world')).toBe('hello-world');
    });

    it('should handle strings with existing hyphens', () => {
      expect(slugify('hello-world')).toBe('hello-world');
    });

    it('should remove leading and trailing hyphens', () => {
      expect(slugify('-hello-world-')).toBe('hello-world');
    });

    it('should handle strings with leading and trailing spaces', () => {
      expect(slugify('  hello world  ')).toBe('hello-world');
    });

    it('should handle empty strings', () => {
      expect(slugify('')).toBe('');
    });

    it('should handle complex special characters', () => {
      expect(slugify('Hello@#$%World!@#$%Foo')).toBe('helloworldfoo');
    });

    it('should handle consecutive special characters', () => {
      expect(slugify('hello___---world')).toBe('hello-world');
    });
  });

  describe('extractNumbers', () => {
    it('should extract positive integers from string', () => {
      expect(extractNumbers('I have 2 apples and 3 oranges')).toEqual([2, 3]);
    });

    it('should extract negative numbers', () => {
      expect(extractNumbers('Temperature is -5 degrees')).toEqual([-5]);
    });

    it('should extract decimal numbers', () => {
      expect(extractNumbers('Pi is 3.14')).toEqual([3.14]);
    });

    it('should handle strings with no numbers', () => {
      expect(extractNumbers('hello world')).toEqual([]);
    });

    it('should handle empty strings', () => {
      expect(extractNumbers('')).toEqual([]);
    });

    it('should extract multiple decimal numbers', () => {
      expect(extractNumbers('Values: 1.5, 2.7, 3.9')).toEqual([1.5, 2.7, 3.9]);
    });

    it('should handle mixed positive and negative numbers', () => {
      expect(extractNumbers('Range from -10 to 20.5')).toEqual([-10, 20.5]);
    });

    it('should extract numbers at the start and end', () => {
      expect(extractNumbers('123 middle 456')).toEqual([123, 456]);
    });

    it('should handle consecutive numbers', () => {
      expect(extractNumbers('123abc456')).toEqual([123, 456]);
    });
  });

  describe('maskEmail', () => {
    it('should mask email with standard format', () => {
      expect(maskEmail('john@example.com')).toBe('j**n@example.com');
    });

    it('should mask long local parts', () => {
      expect(maskEmail('johnsmith@example.com')).toBe('j*******h@example.com');
    });

    it('should handle short local parts (2 characters)', () => {
      expect(maskEmail('ab@example.com')).toBe('ab@example.com');
    });

    it('should handle single character local parts', () => {
      expect(maskEmail('a@example.com')).toBe('a@example.com');
    });

    it('should return original string if no @ symbol', () => {
      expect(maskEmail('notanemail')).toBe('notanemail');
    });

    it('should return original string if missing local part', () => {
      expect(maskEmail('@example.com')).toBe('@example.com');
    });

    it('should return original string if missing domain', () => {
      expect(maskEmail('john@')).toBe('john@');
    });

    it('should handle three character local parts', () => {
      expect(maskEmail('abc@example.com')).toBe('a*c@example.com');
    });

    it('should not mask the domain', () => {
      expect(maskEmail('test@domain.com')).toBe('t**t@domain.com');
    });

    it('should handle emails with subdomains', () => {
      expect(maskEmail('user@mail.example.com')).toBe('u**r@mail.example.com');
    });
  });
});
