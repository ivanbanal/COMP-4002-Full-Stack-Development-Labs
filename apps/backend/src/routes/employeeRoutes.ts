import { Router } from "express";
import { getDepartments, createEmployee } from "../controllers/employeeController.js";
import { validateEmployee } from "../middleware/validateEmployee.js";
import { requireAuth } from "@clerk/express";

const router = Router();

// GET all departments and employees.
router.get("/departments", getDepartments);

// POST a new employee (requires authentication).
router.post("/employees", requireAuth(), validateEmployee, createEmployee);

export default router;

