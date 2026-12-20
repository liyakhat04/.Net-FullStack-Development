import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';
import { Employee, User } from '../../models/user.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  currentUser: User | null = null;
  employees: Employee[] = [];

  showForm = false;
  isEditMode = false;
  editingEmployeeId: number | null = null;
  formEmployee: Omit<Employee, 'id'> = {
    name: '',
    email: '',
    department: '',
    designation: '',
    status: 'Active'
  };

  constructor(
    private authService: AuthService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.employeeService.getEmployees();
  }

  get activeEmployeesCount(): number {
    return this.employees.filter((e) => e.status === 'Active').length;
  }

  get departmentsCount(): number {
    return new Set(this.employees.map((e) => e.department)).size;
  }

  openAddForm(): void {
    this.isEditMode = false;
    this.editingEmployeeId = null;
    this.formEmployee = {
      name: '',
      email: '',
      department: '',
      designation: '',
      status: 'Active'
    };
    this.showForm = true;
  }

  openEditForm(employee: Employee): void {
    this.isEditMode = true;
    this.editingEmployeeId = employee.id;
    this.formEmployee = {
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      status: employee.status
    };
    this.showForm = true;
  }

  saveEmployee(): void {
    if (!this.formEmployee.name.trim() || !this.formEmployee.email.trim()) {
      return;
    }

    if (this.isEditMode && this.editingEmployeeId !== null) {
      this.employeeService.updateEmployee({
        id: this.editingEmployeeId,
        ...this.formEmployee
      });
    } else {
      this.employeeService.addEmployee(this.formEmployee);
    }

    this.showForm = false;
    this.loadEmployees();
  }

  cancelForm(): void {
    this.showForm = false;
  }

  deleteEmployee(id: number): void {
    this.employeeService.deleteEmployee(id);
    this.loadEmployees();
  }
}
