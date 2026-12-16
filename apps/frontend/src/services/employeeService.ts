import type { Department, Employee } from "@shared/Employee";
import { employeeApi } from "../apis/employeeApi";

export interface CreateEmployeeResult {
    success: boolean;
    message?: string;
    employee?: Employee;
}

export const employeeService = {
    // Retrieves department data through the API.
    async getDepartments(): Promise<Department[]> {
        return employeeApi.getDepartments();
    },

    async createEmployee(
        departmentName: string, 
        employee: Employee,
        token: string
    ): Promise<CreateEmployeeResult> {
        if (employee.firstName.trim().length < 3) {
            return {
                success: false,
                message: "First name must be at least 3 characters."
            };
        }

        try {
            const createdEmployee = await employeeApi.createEmployee(
                departmentName,
                {
                    ...employee,
                    firstName: employee.firstName.trim(),
                    lastName: employee.lastName?.trim() || undefined
                },
                token
            );

            return {
                success: true,
                employee: createdEmployee
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Failed to create employee."
            };
        }
    }
};