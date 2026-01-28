import bcrypt from "bcrypt";
import { User } from "../modules/user/user.model";
import { Role } from "../constants/role.enum";

export const seedAdmin = async () => {
  const adminExists = await User.findOne({
    where: { role: Role.ADMIN },
  });

  if (adminExists) {
    console.log("✅ Admin already exists");
    return;
  }

  const email = process.env.ADMIN_EMAIL || "admin@test.com";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    role: Role.ADMIN, // ✅ ENUM USED
  });

  console.log("🚀 Admin seeded successfully");
};
