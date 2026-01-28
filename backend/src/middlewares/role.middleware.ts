import { Request, Response, NextFunction } from "express";
import { Role } from "../constants/role.enum";
import { AppError } from "../utils/AppError";

interface AuthRequest extends Request {
  user?: {
    id: number;
    role: Role;
  };
}

export const authorize = (...roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError("Access denied", 403));
    }

    next();
  };
};
