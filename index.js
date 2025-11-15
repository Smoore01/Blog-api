const express = require("express")
const mongoose = require("mongoose")
const blogRouter = require("./routes/blogRouter")
require("dotenv").config()



const app = express()
const db = process.env.MONGO_URI
const port = process.env.PORT || 3700

app.use (express.json())
app.use("/api/v2/blog", blogRouter)


const start = async () => {
    try {
        await mongoose.connect(db)
        app.listen(port, () => {
            console.log(`Server listening on ${port}`)
        })  
    } catch (error) {
        console.log(error) 
    }
}
start()















