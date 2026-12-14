export interface DepartmentInfo {
  id: number;
  name: string;
  location?: string;
}

export class Department implements DepartmentInfo {
  constructor(
    public id: number,
    public name: string,
    public location?: string
  ) {}

  getDetails(): string {
    return `${this.name} (Department ID: ${this.id})${this.location ? ` - ${this.location}` : ""}`;
  }
}

export default Department;
