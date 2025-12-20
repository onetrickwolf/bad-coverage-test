export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  role: 'admin' | 'user' | 'guest';
}

export class UserService {
  private users: Map<string, User> = new Map();

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  validateAge(age: number): boolean {
    return age >= 0 && age <= 150;
  }

  validateName(name: string): boolean {
    return name.length >= 2 && name.length <= 100;
  }

  createUser(email: string, name: string, age: number, role: User['role'] = 'user'): User {
    if (!this.validateEmail(email)) {
      throw new Error('Invalid email format');
    }
    if (!this.validateName(name)) {
      throw new Error('Name must be between 2 and 100 characters');
    }
    if (!this.validateAge(age)) {
      throw new Error('Age must be between 0 and 150');
    }

    const id = this.generateId();
    const user: User = { id, email, name, age, role };
    this.users.set(id, user);
    return user;
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 15);
  }

  getUser(id: string): User | undefined {
    return this.users.get(id);
  }

  updateUser(id: string, updates: Partial<Omit<User, 'id'>>): User {
    const user = this.users.get(id);
    if (!user) {
      throw new Error('User not found');
    }

    if (updates.email && !this.validateEmail(updates.email)) {
      throw new Error('Invalid email format');
    }
    if (updates.name && !this.validateName(updates.name)) {
      throw new Error('Name must be between 2 and 100 characters');
    }
    if (updates.age !== undefined && !this.validateAge(updates.age)) {
      throw new Error('Age must be between 0 and 150');
    }

    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  deleteUser(id: string): boolean {
    return this.users.delete(id);
  }

  listUsers(): User[] {
    return Array.from(this.users.values());
  }

  findUsersByRole(role: User['role']): User[] {
    return this.listUsers().filter(user => user.role === role);
  }

  findUserByEmail(email: string): User | undefined {
    return this.listUsers().find(user => user.email === email);
  }

  countUsers(): number {
    return this.users.size;
  }

  isAdmin(userId: string): boolean {
    const user = this.getUser(userId);
    return user?.role === 'admin';
  }
}
