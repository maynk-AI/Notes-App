import express from 'express'
import notesRoutes from './routes/notesRoutes.js'
import cors from "cors"

import { connectDB } from './config/db.js'
import dotenv from "dotenv"
import rateLimiter from './middleware/ratelimiter.js'

dotenv.config()


const app = express()
const PORT = process.env.PORT || 3000



app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173"
}))
app.use(rateLimiter)

app.use("/api/notes", notesRoutes)

connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Sever started on port:",PORT)
    })
})