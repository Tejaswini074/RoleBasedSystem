import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import { User } from "../user/user.model";
import { Role } from "../../constants/role.enum";
import { AppError } from "../../utils/AppError";

export const createUserByAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return next(new AppError("Email, password and role are required", 400));
    }

    if (!Object.values(Role).includes(role)) {
      return next(new AppError("Invalid role", 400));
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return next(new AppError("Email already exists", 409));
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      success: true,
      message: "User created by admin",
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};
