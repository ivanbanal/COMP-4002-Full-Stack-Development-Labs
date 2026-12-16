import type { Department, Employee } from "@shared/Employee";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const employeeApi = {
    async getDepartments(): Promise<Department[]> {
        const response = await fetch(`${API_BASE_URL}/api/departments`);

        if (!response.ok) {
            throw new Error("Failed to retrieve departments.");
        }

        return response.json();
    },

    async createEmployee(
        departmentName: string, 
        employee: Employee,
        token: string
    ): Promise<Employee> {
        const response = await fetch(`${API_BASE_URL}/api/employees`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ departmentName, employee })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create employee.");
        }

        return data.employee;
    }
};