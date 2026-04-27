import { config } from "dotenv";
import { Sequelize } from "sequelize";
config();
export const sequelize = new Sequelize({
    dialect: 'mysql',
    host: 'localhost',
    database: process.env.DB_NAME,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD
})
