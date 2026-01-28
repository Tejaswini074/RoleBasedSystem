import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db";
import { Role } from "../../constants/role.enum";

export class User extends Model {
  declare id: number;
  declare email: string;
  declare password: string;
  declare role: Role;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: { isEmail: true },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    role: {
      type: DataTypes.ENUM(...Object.values(Role)),
      defaultValue: Role.USER,
    },
  },
  {
    sequelize,
    tableName: "users",
  }
);
