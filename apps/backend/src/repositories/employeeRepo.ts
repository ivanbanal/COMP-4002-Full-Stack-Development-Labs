import type { Department, Employee } from "../../../../shared/types/Employee.js";
import { prisma } from "../config/prisma.js";

export const employeeRepo = {
    // Get all departments and their employees.
    async getDepartments(): Promise<Department[]> {
        const departments = await prisma.department.findMany({
            include: {
                employees: true
            }
        });

        return departments.map((department) => ({
            name: department.name,
            employees: department.employees.map((employee) => ({
                firstName: employee.firstName,
                ...(employee.lastName && { lastName: employee.lastName })
            }))
        }));
    },

    // Creates an employee in the specified department.
    async createEmployee(departmentName: string, employee: Employee): Promise<Employee> {
        const department = await prisma.department.findUnique({
            where: {
                name: departmentName
            }
        });
        
        if (!department) {
            throw new Error("Department does not exist.");
        }

        const newEmployee = await prisma.employee.create({
            data: {
                firstName: employee.firstName,
                lastName: employee.lastName,
                departmentId: department.id
            }
        });

        return {
            firstName: newEmployee.firstName,
            ...(newEmployee.lastName && { lastName: newEmployee.lastName })
        };
    }
};