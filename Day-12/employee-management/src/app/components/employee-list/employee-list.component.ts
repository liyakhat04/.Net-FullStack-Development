import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/user.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  searchTerm = '';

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

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.employeeService.getEmployees();
  }

  get filteredEmployees(): Employee[] {
    const query = this.searchTerm.trim().toLowerCase();
    if (!query) {
      return this.employees;
    }
    return this.employees.filter(
      (e) =>
        e.name.toLowerCase().includes(query) ||
        e.email.toLowerCase().includes(query) ||
        e.department.toLowerCase().includes(query) ||
        e.designation.toLowerCase().includes(query)
    );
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
