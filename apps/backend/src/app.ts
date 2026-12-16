import express from "express";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes.js";
import organizationRoutes from "./routes/organizationRoutes.js";
import { clerkMiddleware } from "@clerk/express";

const app = express();

// Allow front-end requests.
app.use(cors());

// Allow the back-end to read JSON request bodies.
app.use(express.json());

// Initialize Clerk authentication.
app.use(clerkMiddleware());

// Register API routes.
app.use("/api", employeeRoutes);
app.use("/api/roles", organizationRoutes);

export default app;