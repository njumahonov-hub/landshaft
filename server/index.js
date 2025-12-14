const express = require("express")
const cors = require("cors")
const landrout = require("./routes/land.routes")
const upload = require("./utils/multer")

require("dotenv").config()

const app = express()
app.use(cors())



app.use("/images", express.static("upload/images"))

app.post("/upload", upload.single("file"), (req, res) => {
    return res.status(201).json({
        filePath: "http://localhost:4001/images/" + req.filename
    })
})


app.use(landrout)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log("server is running :", PORT);
    
})
