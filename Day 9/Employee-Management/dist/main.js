"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Default imports
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = __importDefault(require("./models/Department"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
// Named import (Manager is a default export; DepartmentInfo is a named export).
const Manager_1 = __importDefault(require("./models/Manager"));
console.log("\n========== EMPLOYEE MANAGEMENT APPLICATION ==========");
// Primitive types
const organizationName = "TechNova Solutions";
const establishedYear = 2018;
const isHiring = true;
console.log(`Organization: ${organizationName} | Established: ${establishedYear} | Hiring: ${isHiring}`);
// Interface, object type, optional property, and typed array
const departmentInfo = { id: 10, name: "Engineering", location: "Hyderabad" };
const employeeRecords = [
    { id: 101, name: "Ananya Rao", email: "ananya@technova.com", salary: 65000, status: "Active", departmentId: 10 },
    { id: 102, name: "Rahul Kumar", email: "rahul@technova.com", salary: 58000, status: "Active", departmentId: 10 }
];
// Function parameter and return types
const formatEmployeeCount = (count) => `Total employees: ${count}`;
const service = new EmployeeService_1.default();
const engineering = new Department_1.default(departmentInfo.id, departmentInfo.name, departmentInfo.location);
service.addDepartment(engineering);
for (const record of employeeRecords) {
    const employee = new Employee_1.default(record);
    console.log(service.addEmployee(employee).message);
}
// Manager inherits from Employee and has an additional team array.
const managerInfo = {
    id: 103,
    name: "Priya Sharma",
    email: "priya@technova.com",
    salary: 95000,
    status: "Active",
    departmentId: 10
};
const manager = new Manager_1.default(managerInfo, ["Ananya Rao", "Rahul Kumar"]);
console.log(`Manager: ${manager.name} | Team: ${manager.getTeamDetails()}`);
console.log(service.addEmployee(manager).message);
console.log("\n--- Employee Operations ---");
console.log(service.updateSalary(102, 62000).message);
console.log(service.changeStatus(101, "On Leave").message);
const searchResult = service.findEmployee({ name: "Priya" });
console.log(`Search result: ${searchResult?.getSummary() ?? "No matching employee"}`);
console.log("\n--- Employee Directory ---");
service.getAllEmployees().forEach((employee) => console.log(employee.getSummary()));
console.log(formatEmployeeCount(service.getAllEmployees().length));
// Demonstrate property validation failure (caught so the app can continue).
console.log("\n--- Required Property Validation Demo ---");
try {
    new Employee_1.default({ id: 104, name: "   ", email: "missing-name@technova.com", salary: 40000, status: "Active" });
}
catch (error) {
    const message = error instanceof Error ? error.message : "Unknown validation error";
    console.log(`Expected validation error caught: ${message}`);
}
console.log("\n========== APPLICATION COMPLETED ==========");
