import Employee, { EmployeeInfo } from "./Employee";

export default class Manager extends Employee {
  public team: string[];

  constructor(info: EmployeeInfo, team: string[] = []) {
    super(info);
    this.team = team;
  }

  getTeamDetails(): string {
    return this.team.length > 0 ? this.team.join(", ") : "No team members assigned";
  }
}
