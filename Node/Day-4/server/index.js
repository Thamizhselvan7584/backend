import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import userRoutes from "./routes/userRoutes.js"



dotenv.config()

const port = process.env.PORT || 3000

const App = express()
App.use(cors())
App.use(express.json())

App.use("/api/users", userRoutes);


App.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`);
    
})
