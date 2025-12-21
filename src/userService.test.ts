import { UserService, User } from './userService';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService();
  });

  describe('validateEmail', () => {
    test('should validate correct email formats', () => {
      expect(service.validateEmail('user@example.com')).toBe(true);
      expect(service.validateEmail('test.user@domain.co.uk')).toBe(true);
      expect(service.validateEmail('user+tag@example.com')).toBe(true);
    });

    test('should reject invalid email formats', () => {
      expect(service.validateEmail('invalid')).toBe(false);
      expect(service.validateEmail('invalid@')).toBe(false);
      expect(service.validateEmail('@example.com')).toBe(false);
      expect(service.validateEmail('user@')).toBe(false);
      expect(service.validateEmail('user@domain')).toBe(false);
      expect(service.validateEmail('user @example.com')).toBe(false);
    });
  });

  describe('validateAge', () => {
    test('should validate ages within valid range', () => {
      expect(service.validateAge(0)).toBe(true);
      expect(service.validateAge(25)).toBe(true);
      expect(service.validateAge(150)).toBe(true);
    });

    test('should reject ages outside valid range', () => {
      expect(service.validateAge(-1)).toBe(false);
      expect(service.validateAge(151)).toBe(false);
      expect(service.validateAge(200)).toBe(false);
    });
  });

  describe('validateName', () => {
    test('should validate names within valid length', () => {
      expect(service.validateName('Jo')).toBe(true);
      expect(service.validateName('John Doe')).toBe(true);
      expect(service.validateName('A'.repeat(100))).toBe(true);
    });

    test('should reject names outside valid length', () => {
      expect(service.validateName('J')).toBe(false);
      expect(service.validateName('')).toBe(false);
      expect(service.validateName('A'.repeat(101))).toBe(false);
    });
  });

  describe('createUser', () => {
    test('should create user with valid data', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      expect(user).toBeDefined();
      expect(user.id).toBeDefined();
      expect(user.email).toBe('test@example.com');
      expect(user.name).toBe('John Doe');
      expect(user.age).toBe(30);
      expect(user.role).toBe('user');
    });

    test('should create user with specified role', () => {
      const admin = service.createUser('admin@example.com', 'Admin User', 35, 'admin');

      expect(admin.role).toBe('admin');
    });

    test('should create user with guest role', () => {
      const guest = service.createUser('guest@example.com', 'Guest User', 25, 'guest');

      expect(guest.role).toBe('guest');
    });

    test('should throw error for invalid email', () => {
      expect(() => service.createUser('invalid-email', 'John Doe', 30)).toThrow('Invalid email format');
    });

    test('should throw error for short name', () => {
      expect(() => service.createUser('test@example.com', 'J', 30)).toThrow('Name must be between 2 and 100 characters');
    });

    test('should throw error for long name', () => {
      const longName = 'A'.repeat(101);
      expect(() => service.createUser('test@example.com', longName, 30)).toThrow('Name must be between 2 and 100 characters');
    });

    test('should throw error for negative age', () => {
      expect(() => service.createUser('test@example.com', 'John Doe', -1)).toThrow('Age must be between 0 and 150');
    });

    test('should throw error for age over 150', () => {
      expect(() => service.createUser('test@example.com', 'John Doe', 151)).toThrow('Age must be between 0 and 150');
    });

    test('should accept age of 0', () => {
      const user = service.createUser('test@example.com', 'Baby Doe', 0);

      expect(user.age).toBe(0);
    });

    test('should accept age of 150', () => {
      const user = service.createUser('test@example.com', 'Elder Doe', 150);

      expect(user.age).toBe(150);
    });
  });

  describe('getUser', () => {
    test('should retrieve existing user', () => {
      const created = service.createUser('test@example.com', 'John Doe', 30);

      const retrieved = service.getUser(created.id);

      expect(retrieved).toBeDefined();
      expect(retrieved?.id).toBe(created.id);
      expect(retrieved?.email).toBe(created.email);
    });

    test('should return undefined for non-existent user', () => {
      const retrieved = service.getUser('non-existent-id');

      expect(retrieved).toBeUndefined();
    });
  });

  describe('updateUser', () => {
    test('should update user email', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      const updated = service.updateUser(user.id, { email: 'newemail@example.com' });

      expect(updated.email).toBe('newemail@example.com');
      expect(updated.name).toBe('John Doe');
      expect(updated.age).toBe(30);
    });

    test('should update user name', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      const updated = service.updateUser(user.id, { name: 'Jane Doe' });

      expect(updated.name).toBe('Jane Doe');
      expect(updated.email).toBe('test@example.com');
    });

    test('should update user age', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      const updated = service.updateUser(user.id, { age: 35 });

      expect(updated.age).toBe(35);
    });

    test('should update user role', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      const updated = service.updateUser(user.id, { role: 'admin' });

      expect(updated.role).toBe('admin');
    });

    test('should update multiple fields at once', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      const updated = service.updateUser(user.id, {
        email: 'newemail@example.com',
        name: 'Jane Doe',
        age: 35,
        role: 'admin'
      });

      expect(updated.email).toBe('newemail@example.com');
      expect(updated.name).toBe('Jane Doe');
      expect(updated.age).toBe(35);
      expect(updated.role).toBe('admin');
    });

    test('should throw error when user not found', () => {
      expect(() => service.updateUser('non-existent-id', { name: 'New Name' })).toThrow('User not found');
    });

    test('should throw error for invalid email update', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      expect(() => service.updateUser(user.id, { email: 'invalid-email' })).toThrow('Invalid email format');
    });

    test('should throw error for invalid name update', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      expect(() => service.updateUser(user.id, { name: 'J' })).toThrow('Name must be between 2 and 100 characters');
    });

    test('should throw error for invalid age update', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      expect(() => service.updateUser(user.id, { age: -1 })).toThrow('Age must be between 0 and 150');
      expect(() => service.updateUser(user.id, { age: 151 })).toThrow('Age must be between 0 and 150');
    });

    test('should allow updating age to 0', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      const updated = service.updateUser(user.id, { age: 0 });

      expect(updated.age).toBe(0);
    });
  });

  describe('deleteUser', () => {
    test('should delete existing user', () => {
      const user = service.createUser('test@example.com', 'John Doe', 30);

      const result = service.deleteUser(user.id);

      expect(result).toBe(true);
      expect(service.getUser(user.id)).toBeUndefined();
    });

    test('should return false when deleting non-existent user', () => {
      const result = service.deleteUser('non-existent-id');

      expect(result).toBe(false);
    });
  });

  describe('listUsers', () => {
    test('should return all users', () => {
      service.createUser('user1@example.com', 'User One', 25);
      service.createUser('user2@example.com', 'User Two', 30);
      service.createUser('user3@example.com', 'User Three', 35);

      const users = service.listUsers();

      expect(users).toHaveLength(3);
    });

    test('should return empty array when no users exist', () => {
      const users = service.listUsers();

      expect(users).toHaveLength(0);
    });
  });

  describe('findUsersByRole', () => {
    test('should find all users with specified role', () => {
      service.createUser('user1@example.com', 'User One', 25, 'user');
      service.createUser('admin1@example.com', 'Admin One', 30, 'admin');
      service.createUser('user2@example.com', 'User Two', 35, 'user');
      service.createUser('admin2@example.com', 'Admin Two', 40, 'admin');

      const admins = service.findUsersByRole('admin');
      const users = service.findUsersByRole('user');
      const guests = service.findUsersByRole('guest');

      expect(admins).toHaveLength(2);
      expect(users).toHaveLength(2);
      expect(guests).toHaveLength(0);
    });

    test('should return empty array when no users have the role', () => {
      service.createUser('user1@example.com', 'User One', 25, 'user');

      const admins = service.findUsersByRole('admin');

      expect(admins).toHaveLength(0);
    });
  });

  describe('findUserByEmail', () => {
    test('should find user by email', () => {
      const created = service.createUser('test@example.com', 'John Doe', 30);

      const found = service.findUserByEmail('test@example.com');

      expect(found).toBeDefined();
      expect(found?.id).toBe(created.id);
      expect(found?.email).toBe('test@example.com');
    });

    test('should return undefined when email not found', () => {
      service.createUser('test@example.com', 'John Doe', 30);

      const found = service.findUserByEmail('notfound@example.com');

      expect(found).toBeUndefined();
    });

    test('should return undefined when no users exist', () => {
      const found = service.findUserByEmail('test@example.com');

      expect(found).toBeUndefined();
    });
  });

  describe('countUsers', () => {
    test('should return correct count of users', () => {
      expect(service.countUsers()).toBe(0);

      service.createUser('user1@example.com', 'User One', 25);
      expect(service.countUsers()).toBe(1);

      service.createUser('user2@example.com', 'User Two', 30);
      expect(service.countUsers()).toBe(2);

      service.createUser('user3@example.com', 'User Three', 35);
      expect(service.countUsers()).toBe(3);
    });

    test('should update count after deletion', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);

      expect(service.countUsers()).toBe(2);

      service.deleteUser(user1.id);
      expect(service.countUsers()).toBe(1);

      service.deleteUser(user2.id);
      expect(service.countUsers()).toBe(0);
    });
  });

  describe('isAdmin', () => {
    test('should return true for admin users', () => {
      const admin = service.createUser('admin@example.com', 'Admin User', 30, 'admin');

      expect(service.isAdmin(admin.id)).toBe(true);
    });

    test('should return false for non-admin users', () => {
      const user = service.createUser('user@example.com', 'Regular User', 30, 'user');
      const guest = service.createUser('guest@example.com', 'Guest User', 25, 'guest');

      expect(service.isAdmin(user.id)).toBe(false);
      expect(service.isAdmin(guest.id)).toBe(false);
    });

    test('should return false for non-existent users', () => {
      expect(service.isAdmin('non-existent-id')).toBe(false);
    });

    test('should return false after deleting admin user', () => {
      const admin = service.createUser('admin@example.com', 'Admin User', 30, 'admin');
      service.deleteUser(admin.id);

      expect(service.isAdmin(admin.id)).toBe(false);
    });

    test('should return true after updating user to admin', () => {
      const user = service.createUser('user@example.com', 'User', 30, 'user');
      expect(service.isAdmin(user.id)).toBe(false);

      service.updateUser(user.id, { role: 'admin' });
      expect(service.isAdmin(user.id)).toBe(true);
    });
  });
});
