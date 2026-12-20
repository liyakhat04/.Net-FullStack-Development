import { Injectable } from '@angular/core';
import { Employee, EmployeeTask } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employees: Employee[] = [
    {
      id: 101,
      name: 'Aarav Patel',
      email: 'aarav.patel@company.com',
      department: 'Engineering',
      designation: 'Senior Software Engineer',
      status: 'Active'
    },
    {
      id: 102,
      name: 'Priya Sharma',
      email: 'employee@gmail.com',
      department: 'Engineering',
      designation: 'Full Stack Developer',
      status: 'Active'
    },
    {
      id: 103,
      name: 'Rohan Verma',
      email: 'rohan.verma@company.com',
      department: 'Human Resources',
      designation: 'HR Specialist',
      status: 'Active'
    },
    {
      id: 104,
      name: 'Sneha Reddy',
      email: 'sneha.reddy@company.com',
      department: 'Finance',
      designation: 'Financial Analyst',
      status: 'On Leave'
    },
    {
      id: 105,
      name: 'Vikram Nair',
      email: 'vikram.nair@company.com',
      department: 'QA & Testing',
      designation: 'QA Automation Lead',
      status: 'Active'
    },
    {
      id: 106,
      name: 'Meera Iyer',
      email: 'meera.iyer@company.com',
      department: 'Product Design',
      designation: 'UI/UX Designer',
      status: 'Active'
    }
  ];

  private tasks: EmployeeTask[] = [
    {
      id: 1,
      title: 'Implement Role-Based Route Guards',
      description: 'Configure AuthGuard and RoleGuard to protect Admin and Employee routes.',
      dueDate: '2026-12-18',
      priority: 'High',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Build Employee Dashboard UI',
      description: 'Create responsive Bootstrap cards for employee profile and task tracking.',
      dueDate: '2026-12-19',
      priority: 'High',
      status: 'In Progress'
    },
    {
      id: 3,
      title: 'Write Unit Tests for AuthService',
      description: 'Verify login, logout, and localStorage session cleanup behavior.',
      dueDate: '2026-12-21',
      priority: 'Medium',
      status: 'Pending'
    },
    {
      id: 4,
      title: 'Update Sprint Documentation',
      description: 'Document component hierarchy and routing table in the project README.',
      dueDate: '2026-12-22',
      priority: 'Low',
      status: 'Pending'
    },
    {
      id: 5,
      title: 'Review API Integration Specs',
      description: 'Prepare service interfaces for upcoming .NET Web API integration.',
      dueDate: '2026-12-20',
      priority: 'Medium',
      status: 'In Progress'
    }
  ];

  getEmployees(): Employee[] {
    return [...this.employees];
  }

  addEmployee(employee: Omit<Employee, 'id'>): Employee {
    const nextId =
      this.employees.length > 0
        ? Math.max(...this.employees.map((e) => e.id)) + 1
        : 101;
    const created: Employee = { id: nextId, ...employee };
    this.employees = [...this.employees, created];
    return created;
  }

  updateEmployee(updated: Employee): void {
    this.employees = this.employees.map((emp) =>
      emp.id === updated.id ? { ...updated } : emp
    );
  }

  deleteEmployee(id: number): void {
    this.employees = this.employees.filter((emp) => emp.id !== id);
  }

  getAssignedTasks(): EmployeeTask[] {
    return [...this.tasks];
  }
}
