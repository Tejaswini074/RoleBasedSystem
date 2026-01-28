import express from "express";
import cors from "cors";
import { Application } from "express";
import { globalErrorHandler } from "./middlewares/error.middleware";
import authRoutes from "./modules/auth/auth.routes"
import { Request,Response } from "express";
import adminRoutes from "./modules/admin/admin.route";

const app : Application = express()

app.use(cors());

app.use(express.json());


app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);



app.use(globalErrorHandler);

export default app;
