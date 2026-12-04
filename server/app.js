require("dotenv").config()
const express = require("express")
const cors = require('cors')
const fileUpload = require("express-fileupload")
const cookieParser = require('cookie-parser')
const mongoose = require('mongoose')
const path = require('path')

async function start() {
 return await mongoose.connect(process.env.URI)   
}
start()

const PORT = process.env.PORT
const CLIENT_URI = process.env.CLIENT_URI
const app = express()



app.use(cors({
    credentials: true,
    origin: [CLIENT_URI]
}))


app.use(express.json())
app.use(cookieParser())
app.use(fileUpload())


app.use("/users", require('./routes/userRoutes'))
app.use("/images", require('./routes/imageRoutes'))
app.use("/photos", express.static(path.join(__dirname, "images")))
app.use("/profile", express.static(path.join(__dirname, "pics")))

mongoose.connection.on("open", () => {
    console.log("connected to DB")
    app.listen(PORT, () => {
        console.log(`server running on port ${PORT}`)
    })
})