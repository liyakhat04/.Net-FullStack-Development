import Employee, { EmploymentStatus } from "../models/Employee";
import Department from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";

// Type alias and object type used by the service.
export type EmployeeSearch = { id?: number; name?: string };
export type ServiceResult = { success: boolean; message: string };

export default class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  @LogMethod
  addEmployee(employee: Employee): ServiceResult {
    if (this.employees.some((item) => item.id === employee.id)) {
      return { success: false, message: `Employee ID ${employee.id} already exists.` };
    }

    this.employees.push(employee);
    return { success: true, message: `${employee.name} added successfully.` };
  }

  @LogMethod
  updateSalary(employeeId: number, newSalary: number): ServiceResult {
    const employee = this.employees.find((item) => item.id === employeeId);
    if (!employee) return { success: false, message: "Employee not found." };
    if (newSalary <= 0) return { success: false, message: "Salary must be greater than zero." };

    employee.salary = newSalary;
    return { success: true, message: `Salary updated for ${employee.name}.` };
  }

  addDepartment(department: Department): void {
    this.departments.push(department);
    console.log(`Department added: ${department.getDetails()}`);
  }

  findEmployee(criteria: EmployeeSearch): Employee | undefined {
    return this.employees.find((employee) =>
      (criteria.id !== undefined && employee.id === criteria.id) ||
      (criteria.name !== undefined && employee.name.toLowerCase().includes(criteria.name.toLowerCase()))
    );
  }

  changeStatus(employeeId: number, status: EmploymentStatus): ServiceResult {
    const employee = this.employees.find((item) => item.id === employeeId);
    if (!employee) return { success: false, message: "Employee not found." };
    employee.status = status;
    return { success: true, message: `${employee.name}'s status changed to ${status}.` };
  }

  getAllEmployees(): Employee[] {
    return [...this.employees];
  }

  getDepartments(): Department[] {
    return [...this.departments];
  }
}
