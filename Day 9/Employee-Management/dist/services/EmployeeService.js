"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    constructor() {
        this.employees = [];
        this.departments = [];
    }
    addEmployee(employee) {
        if (this.employees.some((item) => item.id === employee.id)) {
            return { success: false, message: `Employee ID ${employee.id} already exists.` };
        }
        this.employees.push(employee);
        return { success: true, message: `${employee.name} added successfully.` };
    }
    updateSalary(employeeId, newSalary) {
        const employee = this.employees.find((item) => item.id === employeeId);
        if (!employee)
            return { success: false, message: "Employee not found." };
        if (newSalary <= 0)
            return { success: false, message: "Salary must be greater than zero." };
        employee.salary = newSalary;
        return { success: true, message: `Salary updated for ${employee.name}.` };
    }
    addDepartment(department) {
        this.departments.push(department);
        console.log(`Department added: ${department.getDetails()}`);
    }
    findEmployee(criteria) {
        return this.employees.find((employee) => (criteria.id !== undefined && employee.id === criteria.id) ||
            (criteria.name !== undefined && employee.name.toLowerCase().includes(criteria.name.toLowerCase())));
    }
    changeStatus(employeeId, status) {
        const employee = this.employees.find((item) => item.id === employeeId);
        if (!employee)
            return { success: false, message: "Employee not found." };
        employee.status = status;
        return { success: true, message: `${employee.name}'s status changed to ${status}.` };
    }
    getAllEmployees() {
        return [...this.employees];
    }
    getDepartments() {
        return [...this.departments];
    }
}
exports.default = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
