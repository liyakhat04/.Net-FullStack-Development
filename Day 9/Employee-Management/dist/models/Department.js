"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(id, name, location) {
        this.id = id;
        this.name = name;
        this.location = location;
    }
    getDetails() {
        return `${this.name} (Department ID: ${this.id})${this.location ? ` - ${this.location}` : ""}`;
    }
}
exports.Department = Department;
exports.default = Department;
