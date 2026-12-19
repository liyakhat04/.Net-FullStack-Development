import { LogClass } from "../decorators/LogClass";
import { Required, validateRequiredProperties } from "../decorators/Required";

export type EmploymentStatus = "Active" | "On Leave" | "Resigned";

export interface EmployeeInfo {
  id: number;
  name: string;
  email: string;
  salary: number;
  status: EmploymentStatus;
  departmentId?: number;
}

@LogClass
export class Employee implements EmployeeInfo {
  @Required
  public id!: number;

  @Required
  public name!: string;

  @Required
  public email!: string;

  public salary: number;
  public status: EmploymentStatus;
  public departmentId?: number;

  constructor(info: EmployeeInfo) {
    this.id = info.id;
    this.name = info.name;
    this.email = info.email;
    this.salary = info.salary;
    this.status = info.status;
    this.departmentId = info.departmentId;

    // Property decorators register required fields; validate them at runtime.
    validateRequiredProperties(this);
  }

  getSummary(): string {
    return `${this.name} | ${this.email} | Salary: ₹${this.salary} | ${this.status}`;
  }
}

export default Employee;
