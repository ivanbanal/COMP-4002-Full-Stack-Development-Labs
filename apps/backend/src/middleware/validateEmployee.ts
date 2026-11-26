import { response, type NextFunction, type Request, type Response } from "express";

export const validateEmployee = (
    req: Request, 
    res: Response,
    next: NextFunction
 ) => {
    const { departmentName, employee } = req.body;

    if (typeof departmentName !== "string" || !departmentName.trim()) {
        return res.status(400).json({
            message: "Department name is required."
        });
    }

    if (
        !employee || 
        typeof employee.firstName !== "string" || 
        employee.firstName.trim().length < 3
    ) {
        return res.status(400).json({
            message: "A valid employee first name is required."
        });
    }

    if (employee.lastName !== undefined && typeof employee.lastName !== "string") {
        return res.status(400).json({
            message: "Last name must be a string."
        });
    }

    next();
};