import { Router } from "express";
import {  login } from "./auth.controllers";

const router = Router();
console.log(" AUTH.ROUTES.TS LOADED");


router.post("/login", login);

export default router;