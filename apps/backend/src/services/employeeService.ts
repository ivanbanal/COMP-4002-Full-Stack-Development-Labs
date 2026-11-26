import type { Employee } from "@shared/Employee.js";
import { employeeRepo } from "../repositories/employeeRepo.js";

export const employeeService = {
    async getDepartments() {
        return employeeRepo.getDepartments();
    },

    async createEmployee(departmentName: string, employee: Employee) {
        if (employee.firstName.trim().length < 3) {
            throw new Error("First name must be at least 3 characters.");
        }

        return employeeRepo.createEmployee(departmentName, employee)
    }
};