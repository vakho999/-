// src/app.js
import express from "express";
import cors from "cors";
import morgan from "morgan";

import talentRoutes from "./modules/talent/talent.routes.js";
import employerRoutes from "./modules/employer/employer.routes.js";
import userRoutes from "./modules/user/user.routes.js";

import { errorHandler } from "./middleware/error.middleware.js";

const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/talents", talentRoutes);
app.use("/api/employers", employerRoutes);
app.use("/api/users", userRoutes);

app.use(errorHandler);

export default app;
