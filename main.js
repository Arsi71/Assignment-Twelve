import 'dotenv/config';
import express from  "express";
import connectDB from "./src/config/db.js";
import ProductRoutes from "./src/routes/Product.js";

connectDB();

const app = express();

const PORT = 3000;
app.use(express.json());
app.use("/api", ProductRoutes);



app.listen(PORT,()=>{
    console.log("Server is running on port 3000");
}

)

