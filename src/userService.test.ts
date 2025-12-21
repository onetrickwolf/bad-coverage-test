import { UserService, User } from './userService';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService();
  });

  describe('validateEmail', () => {
    test('should return true for valid email', () => {
      expect(service.validateEmail('user@example.com')).toBe(true);
      expect(service.validateEmail('test.user@domain.co.uk')).toBe(true);
      expect(service.validateEmail('user+tag@example.com')).toBe(true);
    });

    test('should return false for invalid email', () => {
      expect(service.validateEmail('invalid')).toBe(false);
      expect(service.validateEmail('@example.com')).toBe(false);
      expect(service.validateEmail('user@')).toBe(false);
      expect(service.validateEmail('user@domain')).toBe(false);
      expect(service.validateEmail('')).toBe(false);
      expect(service.validateEmail('user @example.com')).toBe(false);
    });
  });

  describe('validateAge', () => {
    test('should return true for valid age', () => {
      expect(service.validateAge(0)).toBe(true);
      expect(service.validateAge(25)).toBe(true);
      expect(service.validateAge(150)).toBe(true);
    });

    test('should return false for invalid age', () => {
      expect(service.validateAge(-1)).toBe(false);
      expect(service.validateAge(151)).toBe(false);
      expect(service.validateAge(200)).toBe(false);
    });
  });

  describe('validateName', () => {
    test('should return true for valid name', () => {
      expect(service.validateName('Jo')).toBe(true);
      expect(service.validateName('John Doe')).toBe(true);
      expect(service.validateName('A'.repeat(100))).toBe(true);
    });

    test('should return false for invalid name', () => {
      expect(service.validateName('')).toBe(false);
      expect(service.validateName('J')).toBe(false);
      expect(service.validateName('A'.repeat(101))).toBe(false);
    });
  });

  describe('createUser', () => {
    test('should create user with valid inputs', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      expect(user.id).toBeDefined();
      expect(user.email).toBe('user@example.com');
      expect(user.name).toBe('John Doe');
      expect(user.age).toBe(30);
      expect(user.role).toBe('user');
    });

    test('should create user with custom role', () => {
      const user = service.createUser('admin@example.com', 'Admin User', 40, 'admin');
      expect(user.role).toBe('admin');
    });

    test('should create guest user', () => {
      const user = service.createUser('guest@example.com', 'Guest User', 25, 'guest');
      expect(user.role).toBe('guest');
    });

    test('should throw error for invalid email', () => {
      expect(() => service.createUser('invalid-email', 'John Doe', 30)).toThrow('Invalid email format');
    });

    test('should throw error for invalid name length (too short)', () => {
      expect(() => service.createUser('user@example.com', 'J', 30)).toThrow('Name must be between 2 and 100 characters');
    });

    test('should throw error for invalid name length (too long)', () => {
      const longName = 'A'.repeat(101);
      expect(() => service.createUser('user@example.com', longName, 30)).toThrow('Name must be between 2 and 100 characters');
    });

    test('should throw error for invalid age (negative)', () => {
      expect(() => service.createUser('user@example.com', 'John Doe', -1)).toThrow('Age must be between 0 and 150');
    });

    test('should throw error for invalid age (too high)', () => {
      expect(() => service.createUser('user@example.com', 'John Doe', 151)).toThrow('Age must be between 0 and 150');
    });

    test('should allow age of 0', () => {
      const user = service.createUser('baby@example.com', 'Baby Doe', 0);
      expect(user.age).toBe(0);
    });

    test('should allow age of 150', () => {
      const user = service.createUser('old@example.com', 'Old Person', 150);
      expect(user.age).toBe(150);
    });

    test('should generate unique IDs for different users', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 30);
      const user2 = service.createUser('user2@example.com', 'User Two', 25);
      expect(user1.id).not.toBe(user2.id);
    });
  });

  describe('getUser', () => {
    test('should return user by id', () => {
      const createdUser = service.createUser('user@example.com', 'John Doe', 30);
      const retrievedUser = service.getUser(createdUser.id);
      expect(retrievedUser).toEqual(createdUser);
    });

    test('should return undefined for non-existent user', () => {
      const user = service.getUser('non-existent-id');
      expect(user).toBeUndefined();
    });
  });

  describe('updateUser', () => {
    test('should update user email', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const updated = service.updateUser(user.id, { email: 'newemail@example.com' });
      expect(updated.email).toBe('newemail@example.com');
      expect(updated.name).toBe('John Doe');
      expect(updated.age).toBe(30);
    });

    test('should update user name', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const updated = service.updateUser(user.id, { name: 'Jane Doe' });
      expect(updated.name).toBe('Jane Doe');
    });

    test('should update user age', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const updated = service.updateUser(user.id, { age: 35 });
      expect(updated.age).toBe(35);
    });

    test('should update user role', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const updated = service.updateUser(user.id, { role: 'admin' });
      expect(updated.role).toBe('admin');
    });

    test('should update multiple fields at once', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const updated = service.updateUser(user.id, {
        email: 'newemail@example.com',
        name: 'Jane Smith',
        age: 28,
        role: 'admin'
      });
      expect(updated.email).toBe('newemail@example.com');
      expect(updated.name).toBe('Jane Smith');
      expect(updated.age).toBe(28);
      expect(updated.role).toBe('admin');
    });

    test('should throw error if user not found', () => {
      expect(() => service.updateUser('non-existent-id', { name: 'New Name' })).toThrow('User not found');
    });

    test('should throw error for invalid email update', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      expect(() => service.updateUser(user.id, { email: 'invalid-email' })).toThrow('Invalid email format');
    });

    test('should throw error for invalid name update (too short)', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      expect(() => service.updateUser(user.id, { name: 'J' })).toThrow('Name must be between 2 and 100 characters');
    });

    test('should throw error for invalid name update (too long)', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const longName = 'A'.repeat(101);
      expect(() => service.updateUser(user.id, { name: longName })).toThrow('Name must be between 2 and 100 characters');
    });

    test('should throw error for invalid age update (negative)', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      expect(() => service.updateUser(user.id, { age: -1 })).toThrow('Age must be between 0 and 150');
    });

    test('should throw error for invalid age update (too high)', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      expect(() => service.updateUser(user.id, { age: 151 })).toThrow('Age must be between 0 and 150');
    });

    test('should allow updating age to 0', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const updated = service.updateUser(user.id, { age: 0 });
      expect(updated.age).toBe(0);
    });

    test('should persist updates in the service', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      service.updateUser(user.id, { name: 'Updated Name' });
      const retrieved = service.getUser(user.id);
      expect(retrieved?.name).toBe('Updated Name');
    });
  });

  describe('deleteUser', () => {
    test('should delete existing user', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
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
    test('should return empty array when no users', () => {
      const users = service.listUsers();
      expect(users).toEqual([]);
    });

    test('should return all users', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 25);
      const user2 = service.createUser('user2@example.com', 'User Two', 30);
      const user3 = service.createUser('user3@example.com', 'User Three', 35);

      const users = service.listUsers();
      expect(users).toHaveLength(3);
      expect(users).toContainEqual(user1);
      expect(users).toContainEqual(user2);
      expect(users).toContainEqual(user3);
    });
  });

  describe('findUsersByRole', () => {
    test('should return users with specific role', () => {
      const admin1 = service.createUser('admin1@example.com', 'Admin One', 40, 'admin');
      const admin2 = service.createUser('admin2@example.com', 'Admin Two', 45, 'admin');
      const user = service.createUser('user@example.com', 'Regular User', 30, 'user');
      const guest = service.createUser('guest@example.com', 'Guest User', 25, 'guest');

      const admins = service.findUsersByRole('admin');
      expect(admins).toHaveLength(2);
      expect(admins).toContainEqual(admin1);
      expect(admins).toContainEqual(admin2);
    });

    test('should return empty array when no users with role', () => {
      service.createUser('user@example.com', 'Regular User', 30, 'user');
      const admins = service.findUsersByRole('admin');
      expect(admins).toEqual([]);
    });

    test('should find users by user role', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 30, 'user');
      const user2 = service.createUser('user2@example.com', 'User Two', 35, 'user');
      service.createUser('admin@example.com', 'Admin', 40, 'admin');

      const users = service.findUsersByRole('user');
      expect(users).toHaveLength(2);
      expect(users).toContainEqual(user1);
      expect(users).toContainEqual(user2);
    });

    test('should find users by guest role', () => {
      const guest = service.createUser('guest@example.com', 'Guest User', 25, 'guest');
      service.createUser('user@example.com', 'Regular User', 30, 'user');

      const guests = service.findUsersByRole('guest');
      expect(guests).toHaveLength(1);
      expect(guests[0]).toEqual(guest);
    });
  });

  describe('findUserByEmail', () => {
    test('should return user with matching email', () => {
      const user = service.createUser('user@example.com', 'John Doe', 30);
      const found = service.findUserByEmail('user@example.com');
      expect(found).toEqual(user);
    });

    test('should return undefined for non-existent email', () => {
      service.createUser('user@example.com', 'John Doe', 30);
      const found = service.findUserByEmail('nonexistent@example.com');
      expect(found).toBeUndefined();
    });

    test('should return first user when multiple users exist', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 30);
      service.createUser('user2@example.com', 'User Two', 35);
      const found = service.findUserByEmail('user1@example.com');
      expect(found).toEqual(user1);
    });
  });

  describe('countUsers', () => {
    test('should return 0 when no users', () => {
      expect(service.countUsers()).toBe(0);
    });

    test('should return correct count of users', () => {
      service.createUser('user1@example.com', 'User One', 30);
      expect(service.countUsers()).toBe(1);

      service.createUser('user2@example.com', 'User Two', 35);
      expect(service.countUsers()).toBe(2);

      service.createUser('user3@example.com', 'User Three', 40);
      expect(service.countUsers()).toBe(3);
    });

    test('should decrease count after deleting user', () => {
      const user1 = service.createUser('user1@example.com', 'User One', 30);
      service.createUser('user2@example.com', 'User Two', 35);
      expect(service.countUsers()).toBe(2);

      service.deleteUser(user1.id);
      expect(service.countUsers()).toBe(1);
    });
  });

  describe('isAdmin', () => {
    test('should return true for admin user', () => {
      const admin = service.createUser('admin@example.com', 'Admin User', 40, 'admin');
      expect(service.isAdmin(admin.id)).toBe(true);
    });

    test('should return false for regular user', () => {
      const user = service.createUser('user@example.com', 'Regular User', 30, 'user');
      expect(service.isAdmin(user.id)).toBe(false);
    });

    test('should return false for guest user', () => {
      const guest = service.createUser('guest@example.com', 'Guest User', 25, 'guest');
      expect(service.isAdmin(guest.id)).toBe(false);
    });

    test('should return false for non-existent user', () => {
      expect(service.isAdmin('non-existent-id')).toBe(false);
    });

    test('should return true after upgrading user to admin', () => {
      const user = service.createUser('user@example.com', 'Regular User', 30, 'user');
      expect(service.isAdmin(user.id)).toBe(false);

      service.updateUser(user.id, { role: 'admin' });
      expect(service.isAdmin(user.id)).toBe(true);
    });
  });
});
