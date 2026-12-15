import { Router } from "express";
import { getRoles, createPerson } from "../controllers/organizationController.js";
import { validateRole } from "../middleware/validateRole.js";

const router = Router();

// GET all organization records.
router.get("/", getRoles);

// POST a new organization record.
router.post("/", validateRole, createPerson);

export default router;

