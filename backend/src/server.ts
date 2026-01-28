import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import sequelize from "./config/db";
import "./modules/user/user.model";
// import { seedAdmin } from "./utils/seedAdmin";

const PORT = 5000;

const startServer = async () => {

    // await sequelize.sync();  

    // await seedAdmin();

    app.listen(PORT, () => {
      console.log(`Backend running on ${PORT}`);
    });
 
};

startServer();
