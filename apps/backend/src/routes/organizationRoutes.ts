import { Router } from "express";
import { getRoles, createPerson } from "../controllers/organizationController.js";
import { validateRole } from "../middleware/validateRole.js";
import { requireAuth } from "@clerk/express";

const router = Router();

// GET all organization records.
router.get("/", getRoles);

// POST a new organization record (requires authentication).
router.post("/", requireAuth(), validateRole, createPerson);

export default router;

