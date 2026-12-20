export type UserRole = 'ADMIN' | 'EMPLOYEE';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  designation: string;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  status: 'Active' | 'On Leave';
}

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface EmployeeTask {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  status: TaskStatus;
}
