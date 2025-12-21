import { UserService, User } from './userService';

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('validateEmail', () => {
    it('should return true for valid email addresses', () => {
      expect(userService.validateEmail('user@example.com')).toBe(true);
      expect(userService.validateEmail('test.user@domain.co.uk')).toBe(true);
      expect(userService.validateEmail('user+tag@example.com')).toBe(true);
      expect(userService.validateEmail('user_name@example.com')).toBe(true);
    });

    it('should return false for invalid email addresses', () => {
      expect(userService.validateEmail('invalid')).toBe(false);
      expect(userService.validateEmail('invalid@')).toBe(false);
      expect(userService.validateEmail('@example.com')).toBe(false);
      expect(userService.validateEmail('user@')).toBe(false);
      expect(userService.validateEmail('user @example.com')).toBe(false);
      expect(userService.validateEmail('user@example')).toBe(false);
      expect(userService.validateEmail('')).toBe(false);
      expect(userService.validateEmail('user@.com')).toBe(false);
    });
  });

  describe('validateAge', () => {
    it('should return true for valid ages', () => {
      expect(userService.validateAge(0)).toBe(true);
      expect(userService.validateAge(25)).toBe(true);
      expect(userService.validateAge(150)).toBe(true);
      expect(userService.validateAge(100)).toBe(true);
    });

    it('should return false for invalid ages', () => {
      expect(userService.validateAge(-1)).toBe(false);
      expect(userService.validateAge(151)).toBe(false);
      expect(userService.validateAge(-100)).toBe(false);
      expect(userService.validateAge(200)).toBe(false);
    });

    it('should return false for non-integer ages', () => {
      expect(userService.validateAge(25.5)).toBe(true);
      expect(userService.validateAge(150.1)).toBe(false);
    });
  });

  describe('validateName', () => {
    it('should return true for valid names', () => {
      expect(userService.validateName('Jo')).toBe(true);
      expect(userService.validateName('John Doe')).toBe(true);
      expect(userService.validateName('A'.repeat(100))).toBe(true);
      expect(userService.validateName('Alice')).toBe(true);
    });

    it('should return false for invalid names', () => {
      expect(userService.validateName('A')).toBe(false);
      expect(userService.validateName('')).toBe(false);
      expect(userService.validateName('A'.repeat(101))).toBe(false);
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
      const adminUser = userService.createUser('admin@example.com', 'Admin User', 35, 'admin');
      expect(adminUser.role).toBe('admin');

      const guestUser = userService.createUser('guest@example.com', 'Guest User', 25, 'guest');
      expect(guestUser.role).toBe('guest');
    });

    it('should throw error for invalid email', () => {
      expect(() => {
        userService.createUser('invalid-email', 'John Doe', 30);
      }).toThrow('Invalid email format');
    });

    it('should throw error for invalid name', () => {
      expect(() => {
        userService.createUser('test@example.com', 'A', 30);
      }).toThrow('Name must be between 2 and 100 characters');

      expect(() => {
        userService.createUser('test@example.com', 'A'.repeat(101), 30);
      }).toThrow('Name must be between 2 and 100 characters');
    });

    it('should throw error for invalid age', () => {
      expect(() => {
        userService.createUser('test@example.com', 'John Doe', -1);
      }).toThrow('Age must be between 0 and 150');

      expect(() => {
        userService.createUser('test@example.com', 'John Doe', 151);
      }).toThrow('Age must be between 0 and 150');
    });

    it('should generate unique IDs for different users', () => {
      const user1 = userService.createUser('user1@example.com', 'User One', 25);
      const user2 = userService.createUser('user2@example.com', 'User Two', 30);

      expect(user1.id).not.toBe(user2.id);
    });

    it('should create users with boundary ages', () => {
      const user1 = userService.createUser('user1@example.com', 'User One', 0);
      expect(user1.age).toBe(0);

      const user2 = userService.createUser('user2@example.com', 'User Two', 150);
      expect(user2.age).toBe(150);
    });
  });

  describe('getUser', () => {
    it('should return user when user exists', () => {
      const createdUser = userService.createUser('test@example.com', 'John Doe', 30);
      const retrievedUser = userService.getUser(createdUser.id);

      expect(retrievedUser).toBeDefined();
      expect(retrievedUser?.id).toBe(createdUser.id);
      expect(retrievedUser?.email).toBe('test@example.com');
    });

    it('should return undefined when user does not exist', () => {
      const user = userService.getUser('non-existent-id');
      expect(user).toBeUndefined();
    });
  });

  describe('updateUser', () => {
    it('should update user email', () => {
      const user = userService.createUser('old@example.com', 'John Doe', 30);
      const updatedUser = userService.updateUser(user.id, { email: 'new@example.com' });

      expect(updatedUser.email).toBe('new@example.com');
      expect(updatedUser.name).toBe('John Doe');
      expect(updatedUser.age).toBe(30);
    });

    it('should update user name', () => {
      const user = userService.createUser('test@example.com', 'Old Name', 30);
      const updatedUser = userService.updateUser(user.id, { name: 'New Name' });

      expect(updatedUser.name).toBe('New Name');
      expect(updatedUser.email).toBe('test@example.com');
    });

    it('should update user age', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updatedUser = userService.updateUser(user.id, { age: 35 });

      expect(updatedUser.age).toBe(35);
    });

    it('should update user role', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updatedUser = userService.updateUser(user.id, { role: 'admin' });

      expect(updatedUser.role).toBe('admin');
    });

    it('should update multiple fields at once', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updatedUser = userService.updateUser(user.id, {
        email: 'updated@example.com',
        name: 'Jane Doe',
        age: 28,
        role: 'admin'
      });

      expect(updatedUser.email).toBe('updated@example.com');
      expect(updatedUser.name).toBe('Jane Doe');
      expect(updatedUser.age).toBe(28);
      expect(updatedUser.role).toBe('admin');
    });

    it('should throw error when user not found', () => {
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

    it('should throw error for invalid name update', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(() => {
        userService.updateUser(user.id, { name: 'A' });
      }).toThrow('Name must be between 2 and 100 characters');
    });

    it('should throw error for invalid age update', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);

      expect(() => {
        userService.updateUser(user.id, { age: -1 });
      }).toThrow('Age must be between 0 and 150');

      expect(() => {
        userService.updateUser(user.id, { age: 151 });
      }).toThrow('Age must be between 0 and 150');
    });

    it('should allow updating age to 0', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const updatedUser = userService.updateUser(user.id, { age: 0 });

      expect(updatedUser.age).toBe(0);
    });

    it('should preserve user ID when updating', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const originalId = user.id;
      const updatedUser = userService.updateUser(user.id, { name: 'Jane Doe' });

      expect(updatedUser.id).toBe(originalId);
    });
  });

  describe('deleteUser', () => {
    it('should delete existing user and return true', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      const result = userService.deleteUser(user.id);

      expect(result).toBe(true);
      expect(userService.getUser(user.id)).toBeUndefined();
    });

    it('should return false when user does not exist', () => {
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
    });

    it('should return all users', () => {
      const user1 = userService.createUser('user1@example.com', 'User One', 25);
      const user2 = userService.createUser('user2@example.com', 'User Two', 30);
      const user3 = userService.createUser('user3@example.com', 'User Three', 35);

      const users = userService.listUsers();
      expect(users).toHaveLength(3);
      expect(users).toContainEqual(user1);
      expect(users).toContainEqual(user2);
      expect(users).toContainEqual(user3);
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

    it('should find all users with admin role', () => {
      const admins = userService.findUsersByRole('admin');
      expect(admins).toHaveLength(2);
      expect(admins.every(user => user.role === 'admin')).toBe(true);
    });

    it('should find all users with user role', () => {
      const users = userService.findUsersByRole('user');
      expect(users).toHaveLength(2);
      expect(users.every(user => user.role === 'user')).toBe(true);
    });

    it('should find all users with guest role', () => {
      const guests = userService.findUsersByRole('guest');
      expect(guests).toHaveLength(1);
      expect(guests.every(user => user.role === 'guest')).toBe(true);
    });

    it('should return empty array when no users with specified role exist', () => {
      const newService = new UserService();
      const users = newService.findUsersByRole('admin');
      expect(users).toEqual([]);
    });
  });

  describe('findUserByEmail', () => {
    it('should find user by email', () => {
      userService.createUser('test@example.com', 'John Doe', 30);
      const user = userService.findUserByEmail('test@example.com');

      expect(user).toBeDefined();
      expect(user?.email).toBe('test@example.com');
      expect(user?.name).toBe('John Doe');
    });

    it('should return undefined when user with email does not exist', () => {
      const user = userService.findUserByEmail('nonexistent@example.com');
      expect(user).toBeUndefined();
    });

    it('should find correct user among multiple users', () => {
      userService.createUser('user1@example.com', 'User One', 25);
      userService.createUser('user2@example.com', 'User Two', 30);
      userService.createUser('user3@example.com', 'User Three', 35);

      const user = userService.findUserByEmail('user2@example.com');
      expect(user?.name).toBe('User Two');
    });

    it('should be case sensitive', () => {
      userService.createUser('test@example.com', 'John Doe', 30);
      const user = userService.findUserByEmail('TEST@EXAMPLE.COM');
      expect(user).toBeUndefined();
    });
  });

  describe('countUsers', () => {
    it('should return 0 when no users exist', () => {
      expect(userService.countUsers()).toBe(0);
    });

    it('should return correct count of users', () => {
      userService.createUser('user1@example.com', 'User One', 25);
      expect(userService.countUsers()).toBe(1);

      userService.createUser('user2@example.com', 'User Two', 30);
      expect(userService.countUsers()).toBe(2);

      userService.createUser('user3@example.com', 'User Three', 35);
      expect(userService.countUsers()).toBe(3);
    });

    it('should decrease count when user is deleted', () => {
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
    it('should return true for admin users', () => {
      const admin = userService.createUser('admin@example.com', 'Admin User', 30, 'admin');
      expect(userService.isAdmin(admin.id)).toBe(true);
    });

    it('should return false for non-admin users', () => {
      const user = userService.createUser('user@example.com', 'Regular User', 30, 'user');
      expect(userService.isAdmin(user.id)).toBe(false);

      const guest = userService.createUser('guest@example.com', 'Guest User', 30, 'guest');
      expect(userService.isAdmin(guest.id)).toBe(false);
    });

    it('should return false for non-existent users', () => {
      expect(userService.isAdmin('non-existent-id')).toBe(false);
    });

    it('should return false after user role changes from admin', () => {
      const user = userService.createUser('test@example.com', 'Test User', 30, 'admin');
      expect(userService.isAdmin(user.id)).toBe(true);

      userService.updateUser(user.id, { role: 'user' });
      expect(userService.isAdmin(user.id)).toBe(false);
    });

    it('should return true after user role changes to admin', () => {
      const user = userService.createUser('test@example.com', 'Test User', 30, 'user');
      expect(userService.isAdmin(user.id)).toBe(false);

      userService.updateUser(user.id, { role: 'admin' });
      expect(userService.isAdmin(user.id)).toBe(true);
    });
  });

  describe('Integration scenarios', () => {
    it('should handle complete user lifecycle', () => {
      const user = userService.createUser('test@example.com', 'John Doe', 30);
      expect(userService.countUsers()).toBe(1);

      const retrieved = userService.getUser(user.id);
      expect(retrieved).toEqual(user);

      const updated = userService.updateUser(user.id, { name: 'Jane Doe', age: 31 });
      expect(updated.name).toBe('Jane Doe');
      expect(updated.age).toBe(31);

      const deleted = userService.deleteUser(user.id);
      expect(deleted).toBe(true);
      expect(userService.countUsers()).toBe(0);
    });

    it('should maintain data integrity across operations', () => {
      const user1 = userService.createUser('user1@example.com', 'User One', 25, 'user');
      const user2 = userService.createUser('user2@example.com', 'User Two', 30, 'admin');

      expect(userService.listUsers()).toHaveLength(2);

      userService.updateUser(user1.id, { role: 'admin' });
      expect(userService.findUsersByRole('admin')).toHaveLength(2);

      userService.deleteUser(user2.id);
      expect(userService.findUsersByRole('admin')).toHaveLength(1);
      expect(userService.isAdmin(user1.id)).toBe(true);
      expect(userService.isAdmin(user2.id)).toBe(false);
    });

    it('should handle boundary values correctly', () => {
      const minAgeUser = userService.createUser('min@example.com', 'AB', 0);
      expect(minAgeUser.age).toBe(0);
      expect(minAgeUser.name).toBe('AB');

      const maxAgeUser = userService.createUser('max@example.com', 'A'.repeat(100), 150);
      expect(maxAgeUser.age).toBe(150);
      expect(maxAgeUser.name).toBe('A'.repeat(100));
    });
  });
});
