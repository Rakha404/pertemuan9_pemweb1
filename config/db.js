import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
});

db.connect((err) => {
    if(err){
        console.error("error konseksi databsae", err);
        return;
    }
    console.log("Mysql berhasil connect");
});

export default db;