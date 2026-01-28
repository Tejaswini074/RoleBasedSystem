import { Router } from "express";
import { createUserByAdmin } from "./admin.controller";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import { Role } from "../../constants/role.enum";

const router = Router();

router.post(
  "/users", authenticate,  authorize(Role.ADMIN),  createUserByAdmin
);


export default router;
