import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../user/user.model";
import { AppError } from "../../utils/AppError";

export const loginService = async (
  email: string,
  password: string
) => {
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    return {
      token,
      role: user.role,
      email: user.email,
    };
  } catch (error) {
    throw error; 
  }
};
