import { app } from "./app.js";
import { configDotenv } from "dotenv";
import { connectDB } from "./db/connection.js";

configDotenv();

const PORT = process.env.PORT

connectDB()
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is working on http://localhost:${PORT}`);
    })
})
.catch((err)=>{
    throw new Error(err)
})