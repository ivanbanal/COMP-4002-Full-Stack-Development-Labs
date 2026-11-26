import type { Request, Response } from "express";
import { organizationService } from "../services/organizationService.js";

export const getRoles = async (_req: Request, res: Response) => {
    try {
        const roles = await organizationService.getRoles();
        return res.json(roles);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to retrieve organization records."
        });
    }
};

export const createPerson = async (req: Request, res: Response) => {
    try {
        const createdPerson = await organizationService.createPerson(req.body);

        return res.status(201).json({
            success: true,
            person: createdPerson
        });
    } catch (error) {
        const message = error instanceof Error 
        ? error.message 
        : "Failed to create orgnization record.";

        return res.status(400).json({ message });
    }
};