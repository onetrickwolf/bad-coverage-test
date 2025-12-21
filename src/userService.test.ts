import { UserService, User } from './userService';

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('validateEmail', () => {
    it('should validate correct email formats', () => {
      expect(userService.validateEmail('test@example.com')).toBe(true);
      expect(userService.validateEmail('user.name@domain.co.uk')).toBe(true);
      expect(userService.validateEmail('user+tag@example.org')).toBe(true);
      expect(userService.validateEmail('test123@test-domain.com')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(userService.validateEmail('invalid')).toBe(false);
      expect(userService.validateEmail('invalid@')).toBe(false);
      expect(userService.validateEmail('@example.com')).toBe(false);
      expect(userService.validateEmail('invalid@domain')).toBe(false);
      expect(userService.validateEmail('invalid @domain.com')).toBe(false);
      expect(userService.validateEmail('')).toBe(false);
      expect(userService.validateEmail('user@domain .com')).toBe(false);
    });
  });

  describe('validateAge', () => {
    it('should validate valid ages', () => {
      expect(userService.validateAge(0)).toBe(true);
      expect(userService.validateAge(25)).toBe(true);
      expect(userService.validateAge(150)).toBe(true);
      expect(userService.validateAge(1)).toBe(true);
      expect(userService.validateAge(149)).toBe(true);
    });

    it('should reject invalid ages', () => {
      expect(userService.validateAge(-1)).toBe(false);
      expect(userService.validateAge(151)).toBe(false);
      expect(userService.validateAge(-100)).toBe(false);
      expect(userService.validateAge(200)).toBe(false);
    });
  });

  describe('validateName', () => {
    it('should validate valid names', () => {
      expect(userService.validateName('Jo')).toBe(true);
      expect(userService.validateName('John Doe')).toBe(true);
      expect(userService.validateName('A'.repeat(100))).toBe(true);
      expect(userService.validateName('Al')).toBe(true);
    });

    it('should reject invalid names', () => {
      expect(userService.validateName('J')).toBe(false);
      expect(userService.validateName('')).toBe(false);
      expect(userService.validateName('A'.repeat(101))).toBe(false);
      expect(userService.validateName('A'.repeat(200))).toBe(false);
    });
  });

  describe('createUser', () => {
    it('should create a user with valid data', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(user).toBeDefined();
      expect(user.id).toBeDefined();
      expect(user.email).toBe('test@example.com');
      expect(user.name).toBe('John Doe');
      expect(user.age).toBe(30);
      expect(user.role).toBe('user');
    });

    it('should create a user with specified role', () => {
      const admin = userService.createUser('admin@example.com', 'Admin User', 35, 'admin');
      const guest = userService.createUser('guest@example.com', 'Guest User', 25, 'guest');

      expect(admin.role).toBe('admin');
      expect(guest.role).toBe('guest');
    });

    it('should create users with unique IDs', () => {
      const user1 = userService.createUser('user1@example.com', 'User One', 25);
      const user2 = userService.createUser('user2@example.com', 'User Two', 30);

      expect(user1.id).not.toBe(user2.id);
    });

    it('should throw error for invalid email', () => {
      expect(() => {
        userService.createUser('invalid-email', 'John Doe', 30);
      }).toThrow('Invalid email format');
    });

    it('should throw error for invalid name - too short', () => {
      expect(() => {
        userService.createUser('test@example.com', 'J', 30);
      }).toThrow('Name must be between 2 and 100 characters');
    });

    it('should throw error for invalid name - too long', () => {
      expect(() => {
        userService.createUser('test@example.com', 'A'.repeat(101), 30);
      }).toThrow('Name must be between 2 and 100 characters');
    });

    it('should throw error for invalid age - negative', () => {
      expect(() => {
        userService.createUser('test@example.com', 'John Doe', -1);
      }).toThrow('Age must be between 0 and 150');
    });

    it('should throw error for invalid age - too high', () => {
      expect(() => {
        userService.createUser('test@example.com', 'John Doe', 151);
      }).toThrow('Age must be between 0 and 150');
    });

    it('should create user with boundary ages', () => {
      const youngUser = userService.createUser('young@example.com', 'Young User', 0);
      const oldUser = userService.createUser('old@example.com', 'Old User', 150);

      expect(youngUser.age).toBe(0);
      expect(oldUser.age).toBe(150);
    });
  });

  describe('getUser', () => {
    it('should retrieve an existing user', () => {
      const created = userService.createUser('test@example.com', 'John Doe', 30);
      const retrieved = userService.getUser(created.id);

      expect(retrieved).toBeDefined();
      expect(retrieved).toEqual(created);
    });

    it('should return undefined for non-existent user', () => {
      const result = userService.getUser('non-existent-id');

      expect(result).toBeUndefined();
    });

    it('should return undefined for empty string ID', () => {
      const result = userService.getUser('');

      expect(result).toBeUndefined();
    });
  });

  describe('updateUser', () => {
    it('should update user email', () => {
      const user = userService.createUser('old@example.com', 'John Doe', 30);
      const updated = userService.updateUser(user.id, { email: 'new@example.com' });

      expect(updated.email).toBe('new@example.com');
      expect(updated.name).toBe('John Doe');
      expect(updated.age).toBe(30);
    });

    it('should update user name', () => {
      const user = userService.createUser('test@example.com', 'Old Name', 30);
      const updated = userService.updateUser(user.id, { name: 'New Name' });

      expect(updated.name).toBe('New Name');
      expect(updated.email).toBe('test@example.com');
    });

    it('should update user age', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updated = userService.updateUser(user.id, { age: 35 });

      expect(updated.age).toBe(35);
    });

    it('should update user role', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updated = userService.updateUser(user.id, { role: 'admin' });

      expect(updated.role).toBe('admin');
    });

    it('should update multiple fields at once', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updated = userService.updateUser(user.id, {
        email: 'new@example.com',
        name: 'Jane Doe',
        age: 25,
        role: 'admin'
      });

      expect(updated.email).toBe('new@example.com');
      expect(updated.name).toBe('Jane Doe');
      expect(updated.age).toBe(25);
      expect(updated.role).toBe('admin');
      expect(updated.id).toBe(user.id);
    });

    it('should update age to 0', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updated = userService.updateUser(user.id, { age: 0 });

      expect(updated.age).toBe(0);
    });

    it('should throw error for non-existent user', () => {
      expect(() => {
        userService.updateUser('non-existent-id', { name: 'New Name' });
      }).toThrow('User not found');
    });

    it('should throw error for invalid email update', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(() => {
        userService.updateUser(user.id, { email: 'invalid-email' });
      }).toThrow('Invalid email format');
    });

    it('should throw error for invalid name update - too short', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(() => {
        userService.updateUser(user.id, { name: 'J' });
      }).toThrow('Name must be between 2 and 100 characters');
    });

    it('should throw error for invalid name update - too long', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(() => {
        userService.updateUser(user.id, { name: 'A'.repeat(101) });
      }).toThrow('Name must be between 2 and 100 characters');
    });

    it('should throw error for invalid age update - negative', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(() => {
        userService.updateUser(user.id, { age: -1 });
      }).toThrow('Age must be between 0 and 150');
    });

    it('should throw error for invalid age update - too high', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(() => {
        userService.updateUser(user.id, { age: 151 });
      }).toThrow('Age must be between 0 and 150');
    });

    it('should persist updates in storage', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      userService.updateUser(user.id, { name: 'Updated Name' });
      const retrieved = userService.getUser(user.id);

      expect(retrieved?.name).toBe('Updated Name');
    });
  });

  describe('deleteUser', () => {
    it('should delete an existing user', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const result = userService.deleteUser(user.id);

      expect(result).toBe(true);
      expect(userService.getUser(user.id)).toBeUndefined();
    });

    it('should return false when deleting non-existent user', () => {
      const result = userService.deleteUser('non-existent-id');

      expect(result).toBe(false);
    });

    it('should decrease user count after deletion', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      expect(userService.countUsers()).toBe(1);

      userService.deleteUser(user.id);
      expect(userService.countUsers()).toBe(0);
    });
  });

  describe('listUsers', () => {
    it('should return empty array when no users exist', () => {
      const users = userService.listUsers();

      expect(users).toEqual([]);
      expect(users.length).toBe(0);
    });

    it('should return all users', () => {
      const user1 = userService.createUser('user1@example.com', 'User One', 25);
      const user2 = userService.createUser('user2@example.com', 'User Two', 30);
      const user3 = userService.createUser('user3@example.com', 'User Three', 35);

      const users = userService.listUsers();

      expect(users.length).toBe(3);
      expect(users).toContainEqual(user1);
      expect(users).toContainEqual(user2);
      expect(users).toContainEqual(user3);
    });

    it('should return array independent of internal storage', () => {
      userService.createUser('test@example.com', 'John Doe', 30);
      const users1 = userService.listUsers();
      const users2 = userService.listUsers();

      expect(users1).not.toBe(users2);
      expect(users1).toEqual(users2);
    });
  });

  describe('findUsersByRole', () => {
    beforeEach(() => {
      userService.createUser('admin1@example.com', 'Admin One', 30, 'admin');
      userService.createUser('admin2@example.com', 'Admin Two', 35, 'admin');
      userService.createUser('user1@example.com', 'User One', 25, 'user');
      userService.createUser('user2@example.com', 'User Two', 28, 'user');
      userService.createUser('guest1@example.com', 'Guest One', 20, 'guest');
    });

    it('should find all admins', () => {
      const admins = userService.findUsersByRole('admin');

      expect(admins.length).toBe(2);
      expect(admins.every(user => user.role === 'admin')).toBe(true);
    });

    it('should find all users', () => {
      const users = userService.findUsersByRole('user');

      expect(users.length).toBe(2);
      expect(users.every(user => user.role === 'user')).toBe(true);
    });

    it('should find all guests', () => {
      const guests = userService.findUsersByRole('guest');

      expect(guests.length).toBe(1);
      expect(guests.every(user => user.role === 'guest')).toBe(true);
    });

    it('should return empty array when no users with role exist', () => {
      const newService = new UserService();
      const admins = newService.findUsersByRole('admin');

      expect(admins).toEqual([]);
    });
  });

  describe('findUserByEmail', () => {
    it('should find user by email', () => {
      const created = userService.createUser('test@example.com', 'John Doe', 30);
      const found = userService.findUserByEmail('test@example.com');

      expect(found).toBeDefined();
      expect(found).toEqual(created);
    });

    it('should return undefined for non-existent email', () => {
      const found = userService.findUserByEmail('nonexistent@example.com');

      expect(found).toBeUndefined();
    });

    it('should be case-sensitive', () => {
      userService.createUser('test@example.com', 'John Doe', 30);
      const found = userService.findUserByEmail('TEST@EXAMPLE.COM');

      expect(found).toBeUndefined();
    });

    it('should find the correct user among multiple users', () => {
      userService.createUser('user1@example.com', 'User One', 25);
      const user2 = userService.createUser('user2@example.com', 'User Two', 30);
      userService.createUser('user3@example.com', 'User Three', 35);

      const found = userService.findUserByEmail('user2@example.com');

      expect(found).toEqual(user2);
    });
  });

  describe('countUsers', () => {
    it('should return 0 when no users exist', () => {
      expect(userService.countUsers()).toBe(0);
    });

    it('should return correct count after adding users', () => {
      userService.createUser('user1@example.com', 'User One', 25);
      expect(userService.countUsers()).toBe(1);

      userService.createUser('user2@example.com', 'User Two', 30);
      expect(userService.countUsers()).toBe(2);

      userService.createUser('user3@example.com', 'User Three', 35);
      expect(userService.countUsers()).toBe(3);
    });

    it('should return correct count after deleting users', () => {
      const user1 = userService.createUser('user1@example.com', 'User One', 25);
      const user2 = userService.createUser('user2@example.com', 'User Two', 30);
      expect(userService.countUsers()).toBe(2);

      userService.deleteUser(user1.id);
      expect(userService.countUsers()).toBe(1);

      userService.deleteUser(user2.id);
      expect(userService.countUsers()).toBe(0);
    });
  });

  describe('isAdmin', () => {
    it('should return true for admin user', () => {
      const admin = userService.createUser('admin@example.com', 'Admin User', 30, 'admin');

      expect(userService.isAdmin(admin.id)).toBe(true);
    });

    it('should return false for regular user', () => {
      const user = userService.createUser('user@example.com', 'Regular User', 30, 'user');

      expect(userService.isAdmin(user.id)).toBe(false);
    });

    it('should return false for guest user', () => {
      const guest = userService.createUser('guest@example.com', 'Guest User', 30, 'guest');

      expect(userService.isAdmin(guest.id)).toBe(false);
    });

    it('should return false for non-existent user', () => {
      expect(userService.isAdmin('non-existent-id')).toBe(false);
    });

    it('should return false after user role is changed from admin', () => {
      const admin = userService.createUser('admin@example.com', 'Admin User', 30, 'admin');
      expect(userService.isAdmin(admin.id)).toBe(true);

      userService.updateUser(admin.id, { role: 'user' });
      expect(userService.isAdmin(admin.id)).toBe(false);
    });

    it('should return true after user role is changed to admin', () => {
      const user = userService.createUser('user@example.com', 'Regular User', 30, 'user');
      expect(userService.isAdmin(user.id)).toBe(false);

      userService.updateUser(user.id, { role: 'admin' });
      expect(userService.isAdmin(user.id)).toBe(true);
    });
  });

  describe('Integration tests', () => {
    it('should handle complete user lifecycle', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      expect(userService.countUsers()).toBe(1);

      const retrieved = userService.getUser(user.id);
      expect(retrieved).toEqual(user);

      const updated = userService.updateUser(user.id, { name: 'Jane Doe', role: 'admin' });
      expect(updated.name).toBe('Jane Doe');
      expect(updated.role).toBe('admin');
      expect(userService.isAdmin(user.id)).toBe(true);

      const deleted = userService.deleteUser(user.id);
      expect(deleted).toBe(true);
      expect(userService.countUsers()).toBe(0);
    });

    it('should handle multiple users with different operations', () => {
      const admin = userService.createUser('admin@example.com', 'Admin', 35, 'admin');
      const user1 = userService.createUser('user1@example.com', 'User One', 25);
      const user2 = userService.createUser('user2@example.com', 'User Two', 30);

      expect(userService.countUsers()).toBe(3);
      expect(userService.findUsersByRole('admin').length).toBe(1);
      expect(userService.findUsersByRole('user').length).toBe(2);

      userService.updateUser(user1.id, { role: 'admin' });
      expect(userService.findUsersByRole('admin').length).toBe(2);

      userService.deleteUser(admin.id);
      expect(userService.countUsers()).toBe(2);

      const foundUser = userService.findUserByEmail('user2@example.com');
      expect(foundUser?.id).toBe(user2.id);
    });
  });
});
