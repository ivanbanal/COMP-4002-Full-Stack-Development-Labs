import type { Request, Response } from "express";
import { employeeService } from "../services/employeeService.js";
import { departments } from "../data/departments.js";

export const getDepartments = async (_req: Request, res: Response) => {
    try {
        const departments = await employeeService.getDepartments();
        return res.json(departments);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to retrieve departments."
        });
    }
};

export const createEmployee = async (req: Request, res: Response) => {
    try {
        const { departmentName, employee } = req.body;

        const createdEmployee = await employeeService.createEmployee(
            departmentName,
            employee
        );

        return res.status(201).json({
            success: true,
            employee: createdEmployee
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to create employee.";

        const status = message === "Department does not exist." ? 404 : 400;

        return res.status(status).json({ message });
    }
};