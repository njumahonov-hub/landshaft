const {Router} = require("express")
const { addlandshaft, alllandshaft, onelandshaft, updatelanshaft, deletelandshaft } = require("../controller/data.controller")
const upload = require("../utils/multer")

const landrout = Router()

landrout.post("/add_landshaft", upload.single("photo") , addlandshaft)
landrout.get("/all_landshaft", alllandshaft)
landrout.get("/one_landshaft", onelandshaft)
landrout.put("/update_landshaft", updatelanshaft)
landrout.delete("/delete_landshaft", deletelandshaft)

module.exports = landrout