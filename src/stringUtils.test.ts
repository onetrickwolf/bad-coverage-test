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

describe('capitalize', () => {
  test('capitalizes the first letter of a string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('lowercases remaining letters', () => {
    expect(capitalize('hELLO')).toBe('Hello');
  });

  test('handles single character strings', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('handles empty strings', () => {
    expect(capitalize('')).toBe('');
  });

  test('handles strings that start with uppercase', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  test('handles strings with multiple words', () => {
    expect(capitalize('hello world')).toBe('Hello world');
  });
});

describe('camelCase', () => {
  test('converts space-separated words to camelCase', () => {
    expect(camelCase('hello world')).toBe('helloWorld');
  });

  test('converts multiple words to camelCase', () => {
    expect(camelCase('foo bar baz')).toBe('fooBarBaz');
  });

  test('handles strings already in camelCase', () => {
    expect(camelCase('fooBar')).toBe('fooBar');
  });

  test('handles strings with multiple spaces', () => {
    expect(camelCase('hello   world')).toBe('helloWorld');
  });

  test('handles single word', () => {
    expect(camelCase('hello')).toBe('hello');
  });

  test('handles empty string', () => {
    expect(camelCase('')).toBe('');
  });

  test('handles PascalCase strings', () => {
    expect(camelCase('HelloWorld')).toBe('helloWorld');
  });
});

describe('snakeCase', () => {
  test('converts camelCase to snake_case', () => {
    expect(snakeCase('helloWorld')).toBe('hello_world');
  });

  test('converts PascalCase to snake_case', () => {
    expect(snakeCase('HelloWorld')).toBe('hello_world');
  });

  test('converts space-separated words to snake_case', () => {
    expect(snakeCase('hello world')).toBe('hello_world');
  });

  test('handles multiple spaces', () => {
    expect(snakeCase('hello   world')).toBe('hello_world');
  });

  test('handles single word', () => {
    expect(snakeCase('hello')).toBe('hello');
  });

  test('handles empty string', () => {
    expect(snakeCase('')).toBe('');
  });

  test('handles strings with multiple uppercase letters', () => {
    expect(snakeCase('helloWorldFoo')).toBe('hello_world_foo');
  });
});

describe('kebabCase', () => {
  test('converts camelCase to kebab-case', () => {
    expect(kebabCase('helloWorld')).toBe('hello-world');
  });

  test('converts PascalCase to kebab-case', () => {
    expect(kebabCase('HelloWorld')).toBe('hello-world');
  });

  test('converts space-separated words to kebab-case', () => {
    expect(kebabCase('hello world')).toBe('hello-world');
  });

  test('handles multiple spaces', () => {
    expect(kebabCase('hello   world')).toBe('hello-world');
  });

  test('handles single word', () => {
    expect(kebabCase('hello')).toBe('hello');
  });

  test('handles empty string', () => {
    expect(kebabCase('')).toBe('');
  });

  test('handles strings with multiple uppercase letters', () => {
    expect(kebabCase('helloWorldFoo')).toBe('hello-world-foo');
  });
});

describe('truncate', () => {
  test('truncates string longer than maxLength', () => {
    expect(truncate('hello world', 8)).toBe('hello...');
  });

  test('returns original string if shorter than maxLength', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  test('returns original string if equal to maxLength', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  test('uses custom suffix', () => {
    expect(truncate('hello world', 8, '---')).toBe('hello---');
  });

  test('handles empty string', () => {
    expect(truncate('', 5)).toBe('');
  });

  test('truncates with default suffix correctly', () => {
    expect(truncate('hello world', 10)).toBe('hello w...');
  });

  test('handles very short maxLength', () => {
    expect(truncate('hello', 3)).toBe('...');
  });

  test('handles maxLength smaller than suffix', () => {
    expect(truncate('hello world', 2)).toBe('...');
  });
});

describe('reverse', () => {
  test('reverses a string', () => {
    expect(reverse('hello')).toBe('olleh');
  });

  test('handles single character', () => {
    expect(reverse('a')).toBe('a');
  });

  test('handles empty string', () => {
    expect(reverse('')).toBe('');
  });

  test('handles strings with spaces', () => {
    expect(reverse('hello world')).toBe('dlrow olleh');
  });

  test('handles palindromes', () => {
    expect(reverse('racecar')).toBe('racecar');
  });
});

describe('isPalindrome', () => {
  test('returns true for simple palindromes', () => {
    expect(isPalindrome('racecar')).toBe(true);
  });

  test('returns false for non-palindromes', () => {
    expect(isPalindrome('hello')).toBe(false);
  });

  test('ignores case', () => {
    expect(isPalindrome('RaceCar')).toBe(true);
  });

  test('ignores spaces', () => {
    expect(isPalindrome('race car')).toBe(true);
  });

  test('ignores punctuation', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
  });

  test('handles single character', () => {
    expect(isPalindrome('a')).toBe(true);
  });

  test('handles empty string', () => {
    expect(isPalindrome('')).toBe(true);
  });

  test('handles strings with numbers', () => {
    expect(isPalindrome('12321')).toBe(true);
  });

  test('returns false for non-palindrome with special chars', () => {
    expect(isPalindrome('hello!')).toBe(false);
  });
});

describe('countWords', () => {
  test('counts words in a string', () => {
    expect(countWords('hello world')).toBe(2);
  });

  test('handles single word', () => {
    expect(countWords('hello')).toBe(1);
  });

  test('handles empty string', () => {
    expect(countWords('')).toBe(0);
  });

  test('handles string with only spaces', () => {
    expect(countWords('   ')).toBe(0);
  });

  test('handles multiple spaces between words', () => {
    expect(countWords('hello   world   foo')).toBe(3);
  });

  test('handles leading and trailing spaces', () => {
    expect(countWords('  hello world  ')).toBe(2);
  });

  test('handles multiple words', () => {
    expect(countWords('the quick brown fox')).toBe(4);
  });
});

describe('countVowels', () => {
  test('counts vowels in a string', () => {
    expect(countVowels('hello')).toBe(2);
  });

  test('handles strings with no vowels', () => {
    expect(countVowels('xyz')).toBe(0);
  });

  test('handles uppercase vowels', () => {
    expect(countVowels('HELLO')).toBe(2);
  });

  test('handles mixed case', () => {
    expect(countVowels('HeLLo')).toBe(2);
  });

  test('handles empty string', () => {
    expect(countVowels('')).toBe(0);
  });

  test('counts all vowels (a, e, i, o, u)', () => {
    expect(countVowels('aeiou')).toBe(5);
  });

  test('handles strings with multiple vowels', () => {
    expect(countVowels('beautiful')).toBe(5);
  });
});

describe('countConsonants', () => {
  test('counts consonants in a string', () => {
    expect(countConsonants('hello')).toBe(3);
  });

  test('handles strings with no consonants', () => {
    expect(countConsonants('aeiou')).toBe(0);
  });

  test('handles uppercase consonants', () => {
    expect(countConsonants('HELLO')).toBe(3);
  });

  test('handles mixed case', () => {
    expect(countConsonants('HeLLo')).toBe(3);
  });

  test('handles empty string', () => {
    expect(countConsonants('')).toBe(0);
  });

  test('ignores numbers and special characters', () => {
    expect(countConsonants('h3ll0!')).toBe(3);
  });

  test('counts all consonants', () => {
    expect(countConsonants('bcdfghjklmnpqrstvwxyz')).toBe(21);
  });
});

describe('removeWhitespace', () => {
  test('removes all whitespace from a string', () => {
    expect(removeWhitespace('hello world')).toBe('helloworld');
  });

  test('removes multiple spaces', () => {
    expect(removeWhitespace('hello   world')).toBe('helloworld');
  });

  test('removes tabs and newlines', () => {
    expect(removeWhitespace('hello\tworld\n')).toBe('helloworld');
  });

  test('handles string with no whitespace', () => {
    expect(removeWhitespace('hello')).toBe('hello');
  });

  test('handles empty string', () => {
    expect(removeWhitespace('')).toBe('');
  });

  test('handles string with only whitespace', () => {
    expect(removeWhitespace('   ')).toBe('');
  });
});

describe('padLeft', () => {
  test('pads string on the left with spaces', () => {
    expect(padLeft('hello', 10)).toBe('     hello');
  });

  test('pads with custom character', () => {
    expect(padLeft('hello', 10, '0')).toBe('00000hello');
  });

  test('returns original string if already longer', () => {
    expect(padLeft('hello', 3)).toBe('hello');
  });

  test('returns original string if equal length', () => {
    expect(padLeft('hello', 5)).toBe('hello');
  });

  test('handles empty string', () => {
    expect(padLeft('', 5)).toBe('     ');
  });

  test('handles single character padding', () => {
    expect(padLeft('a', 5, 'x')).toBe('xxxxa');
  });

  test('pads with multiple different characters', () => {
    expect(padLeft('hi', 5, '-')).toBe('---hi');
  });
});

describe('padRight', () => {
  test('pads string on the right with spaces', () => {
    expect(padRight('hello', 10)).toBe('hello     ');
  });

  test('pads with custom character', () => {
    expect(padRight('hello', 10, '0')).toBe('hello00000');
  });

  test('returns original string if already longer', () => {
    expect(padRight('hello', 3)).toBe('hello');
  });

  test('returns original string if equal length', () => {
    expect(padRight('hello', 5)).toBe('hello');
  });

  test('handles empty string', () => {
    expect(padRight('', 5)).toBe('     ');
  });

  test('handles single character padding', () => {
    expect(padRight('a', 5, 'x')).toBe('axxxx');
  });

  test('pads with multiple different characters', () => {
    expect(padRight('hi', 5, '-')).toBe('hi---');
  });
});

describe('slugify', () => {
  test('converts string to URL-friendly slug', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  test('removes special characters', () => {
    expect(slugify('Hello @#$ World!')).toBe('hello-world');
  });

  test('converts spaces to hyphens', () => {
    expect(slugify('foo bar baz')).toBe('foo-bar-baz');
  });

  test('removes leading and trailing hyphens', () => {
    expect(slugify('---hello world---')).toBe('hello-world');
  });

  test('handles multiple spaces', () => {
    expect(slugify('hello   world')).toBe('hello-world');
  });

  test('handles underscores', () => {
    expect(slugify('hello_world')).toBe('hello-world');
  });

  test('handles leading and trailing spaces', () => {
    expect(slugify('  hello world  ')).toBe('hello-world');
  });

  test('handles empty string', () => {
    expect(slugify('')).toBe('');
  });

  test('preserves existing hyphens', () => {
    expect(slugify('hello-world')).toBe('hello-world');
  });

  test('collapses multiple hyphens', () => {
    expect(slugify('hello---world')).toBe('hello-world');
  });
});

describe('extractNumbers', () => {
  test('extracts numbers from a string', () => {
    expect(extractNumbers('I have 2 apples and 3 oranges')).toEqual([2, 3]);
  });

  test('extracts decimal numbers', () => {
    expect(extractNumbers('Price is 19.99')).toEqual([19.99]);
  });

  test('extracts negative numbers', () => {
    expect(extractNumbers('Temperature is -5 degrees')).toEqual([-5]);
  });

  test('handles strings with no numbers', () => {
    expect(extractNumbers('hello world')).toEqual([]);
  });

  test('handles empty string', () => {
    expect(extractNumbers('')).toEqual([]);
  });

  test('extracts multiple numbers in sequence', () => {
    expect(extractNumbers('123 456 789')).toEqual([123, 456, 789]);
  });

  test('extracts negative decimals', () => {
    expect(extractNumbers('Value is -3.14')).toEqual([-3.14]);
  });

  test('handles zero', () => {
    expect(extractNumbers('Count is 0')).toEqual([0]);
  });

  test('extracts numbers mixed with text', () => {
    expect(extractNumbers('abc123def456')).toEqual([123, 456]);
  });
});

describe('maskEmail', () => {
  test('masks email address', () => {
    expect(maskEmail('test@example.com')).toBe('t**t@example.com');
  });

  test('masks long email addresses', () => {
    expect(maskEmail('username@example.com')).toBe('u******e@example.com');
  });

  test('handles short local parts', () => {
    expect(maskEmail('ab@example.com')).toBe('ab@example.com');
  });

  test('handles single character local parts', () => {
    expect(maskEmail('a@example.com')).toBe('a@example.com');
  });

  test('handles three character local parts', () => {
    expect(maskEmail('abc@example.com')).toBe('a*c@example.com');
  });

  test('returns original string if no @ symbol', () => {
    expect(maskEmail('notanemail')).toBe('notanemail');
  });

  test('returns original string if missing local part', () => {
    expect(maskEmail('@example.com')).toBe('@example.com');
  });

  test('returns original string if missing domain', () => {
    expect(maskEmail('test@')).toBe('test@');
  });

  test('handles complex email addresses', () => {
    expect(maskEmail('john.doe@example.com')).toBe('j******e@example.com');
  });

  test('preserves domain unchanged', () => {
    expect(maskEmail('user@test.co.uk')).toBe('u**r@test.co.uk');
  });
});
