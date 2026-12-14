"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const LogClass_1 = require("../decorators/LogClass");
const Required_1 = require("../decorators/Required");
let Employee = class Employee {
    constructor(info) {
        this.id = info.id;
        this.name = info.name;
        this.email = info.email;
        this.salary = info.salary;
        this.status = info.status;
        this.departmentId = info.departmentId;
        // Property decorators register required fields; validate them at runtime.
        (0, Required_1.validateRequiredProperties)(this);
    }
    getSummary() {
        return `${this.name} | ${this.email} | Salary: ₹${this.salary} | ${this.status}`;
    }
};
exports.Employee = Employee;
__decorate([
    Required_1.Required
], Employee.prototype, "id", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "name", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
exports.Employee = Employee = __decorate([
    LogClass_1.LogClass
], Employee);
exports.default = Employee;
