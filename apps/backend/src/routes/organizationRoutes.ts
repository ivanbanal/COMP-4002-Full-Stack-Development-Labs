import { Router } from "express";
import { getRoles, createPerson } from "../controllers/organizationController.js";

const router = Router();

// GET all organization records.
router.get("/", getRoles);

// POST a new organization record.
router.post("/", createPerson);

export default router;

