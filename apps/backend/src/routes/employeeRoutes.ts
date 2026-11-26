import { Router } from "express";
import { getDepartments, createEmployee } from "../controllers/employeeController.js";
import { validateEmployee } from "../middleware/validateEmployee.js";

const router = Router();

// GET all departments and employees.
router.get("/departments", getDepartments);

// POST a new employee.
router.post("/employees", validateEmployee, createEmployee);

export default router;

