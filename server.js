import express from "express";
import userRoutes from "./routes/userRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/user", userRoutes);

app.listen(process.env.PORT, () =>{
    console.log(
        `Server berjalan di http://localhost:${process.env.PORT}`
    );
});
