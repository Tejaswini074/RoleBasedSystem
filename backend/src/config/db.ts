import { Sequelize } from "sequelize";

const sequelize =new Sequelize("rbac_db","root","Root@123" ,{
  dialect: "mysql",
  logging: false,
});

export default sequelize;


