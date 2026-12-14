// Default imports
import Employee from "./models/Employee";
import Department from "./models/Department";
import EmployeeService from "./services/EmployeeService";

// Named import (Manager is a default export; DepartmentInfo is a named export).
import Manager from "./models/Manager";
import { DepartmentInfo } from "./models/Department";
import { EmployeeInfo } from "./models/Employee";

console.log("\n========== EMPLOYEE MANAGEMENT APPLICATION ==========");

// Primitive types
const organizationName: string = "TechNova Solutions";
const establishedYear: number = 2018;
const isHiring: boolean = true;
console.log(`Organization: ${organizationName} | Established: ${establishedYear} | Hiring: ${isHiring}`);

// Interface, object type, optional property, and typed array
const departmentInfo: DepartmentInfo = { id: 10, name: "Engineering", location: "Hyderabad" };
const employeeRecords: EmployeeInfo[] = [
  { id: 101, name: "Ananya Rao", email: "ananya@technova.com", salary: 65000, status: "Active", departmentId: 10 },
  { id: 102, name: "Rahul Kumar", email: "rahul@technova.com", salary: 58000, status: "Active", departmentId: 10 }
];

// Function parameter and return types
const formatEmployeeCount = (count: number): string => `Total employees: ${count}`;

const service = new EmployeeService();
const engineering = new Department(departmentInfo.id, departmentInfo.name, departmentInfo.location);
service.addDepartment(engineering);

for (const record of employeeRecords) {
  const employee = new Employee(record);
  console.log(service.addEmployee(employee).message);
}

// Manager inherits from Employee and has an additional team array.
const managerInfo: EmployeeInfo = {
  id: 103,
  name: "Priya Sharma",
  email: "priya@technova.com",
  salary: 95000,
  status: "Active",
  departmentId: 10
};
const manager = new Manager(managerInfo, ["Ananya Rao", "Rahul Kumar"]);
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
  new Employee({ id: 104, name: "   ", email: "missing-name@technova.com", salary: 40000, status: "Active" });
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown validation error";
  console.log(`Expected validation error caught: ${message}`);
}

console.log("\n========== APPLICATION COMPLETED ==========");
