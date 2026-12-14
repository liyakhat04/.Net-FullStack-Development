"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./Employee"));
class Manager extends Employee_1.default {
    constructor(info, team = []) {
        super(info);
        this.team = team;
    }
    getTeamDetails() {
        return this.team.length > 0 ? this.team.join(", ") : "No team members assigned";
    }
}
exports.default = Manager;
