import express from "express";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes.js";
import organizationRoutes from "./routes/organizationRoutes.js";

const app = express();

// Allow front-end requests.
app.use(cors());

// Allow the back-end to read JSON request bodies.
app.use(express.json());

// Register API routes.
app.use("/api", employeeRoutes);
app.use("/api/roles", organizationRoutes);

export default app;