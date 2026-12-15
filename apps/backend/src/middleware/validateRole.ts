import type { NextFunction, Request, Response } from "express";

export const validateRole = (req: Request, res: Response, next: NextFunction) => {
    const { name, role } = req.body;

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "A valid person name is required."
        });
    }

    if (typeof role !== "string" || !role.trim()) {
        return res.status(400).json({
            message: "A valid role is required."
        });
    }

    next();
};