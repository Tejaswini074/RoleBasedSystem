import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import { User } from "../user/user.model";
import { logintype, registerType, Role } from "../../constants/role.enum";
import { loginService } from "./auth.service";
import { AppError } from "../../utils/AppError";



export const login = async (
  req: Request<{},{},logintype>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError("Email and password are required", 400));
    }

    const data = await loginService(email, password);

    if (!data) {
      return next(new AppError("Invalid email or password", 401));
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data,
    });
  } catch (error) {
    next(error);
  }
};
