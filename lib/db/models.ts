export interface ISubtask {
  _id?: string;
  id: string;
  title: string;
  completed: boolean;
  todoId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ITodo {
  _id?: string;
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  tags: string[];
  subtasks: ISubtask[];
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUser {
  _id?: string;
  id: string;
  name: string;
  email: string;
  password: string; // Hashed password
  role: 'user' | 'admin';
  createdAt?: Date;
  updatedAt?: Date;
}

// Mock User class for demonstration purposes
// In a real app, this would be a Mongoose model
export class User {
  static async create(data: any) {
    // Simulate database creation
    return { ...data, _id: Math.random().toString(36).substr(2, 9) };
  }

  static async findByEmail(email: string) {
    // Simulate finding user by email
    // In a real app, this would query the database
    return null; // Return actual user if found
  }

  static async findById(id: string) {
    // Simulate finding user by ID
    // In a real app, this would query the database
    return null; // Return actual user if found
  }

  static async find() {
    // Simulate finding all users
    return [];
  }
}

// Keep the existing Todo class for backward compatibility
export class Todo {
  static async create(data: any) {
    // Simulate database creation
    return { ...data, _id: Math.random().toString(36).substr(2, 9) };
  }

  static async findByIdAndUpdate(id: string, updates: any) {
    // Simulate database update
    return { ...updates, _id: id };
  }

  static async findByIdAndDelete(id: string) {
    // Simulate database deletion
    return { _id: id };
  }

  static async find() {
    // Simulate finding all todos
    return [];
  }
}
