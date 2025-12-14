const { v4 } = require("uuid")
const { read_file, write_file } = require("../manager/manfer")

const addlandshaft = async (req, res  ) => {
    try  {
       const {category, name, } = req.body
         const file = req.file;


    
       const filedata = read_file("data.json")
      
       filedata.push({
        id:v4(),
        category,
        name,
        img:`http://localhost:4001/images/${file.filename}`
       })

       write_file("data.json", filedata)
       res.status(201).json({
        message: "Succesful added!",
        data: filedata[filedata.length - 1]
       })

    } catch (error){
        res.status(500).json({
            message: error.message
        })
    }
}

const alllandshaft = async (req, res ) => {
    try {
    const filedata = read_file("data.json")
    res.status(200).json(filedata)
    }catch (error){
        res.status(500).json({
            messaga:error.message
        })
    }
}

const onelandshaft = async (req, res) => {
    try {
    const {id} = req.params
    const filedata = read_file("data.json")
    const foundededdata = filedata.find((item) => item.id === id)

    if(!foundededdata){
        return res.status(404).json({
            messaga:"Not found!"
        })
    }

    res.status(200).json(foundededdata)
    }catch (error){
        res.status(500).json({
            messaga: error.messaga
        })
    }
}

const updatelanshaft = async (req, res ) => {
    try {
    const {id} = req.params
    const {category, name, img} = req.body

    const filedata = read_file("data.json")
    const foundededdata = filedata.find((item) => item.id === id)

    if(!foundededdata){
        return res.status(404).json({
            messaga: "Not found!"
        })
    }
      filedata.forEach(item => {
      if(item.id === id){
        item.category = category ? category : item.category
         item.name = name ? name : item.name
          item.img = img ? img : item.img
      }
    })
     
    write_file("data.json", filedata)
    res.status(201).json({
        messaga: "Succesful update!"
    })
 }catch(error){
    res.status(500).json({
        messaga: error.messaga
    })
 }
}

const deletelandshaft = async (req, res) => {
    try {
    const {id} = req.params

    const filedata = read_file("data.json")
    const foundededdata = filedata.find((item) => item.id === id)
    if(!foundededdata){
        return res.status(404).json({
            messaga: "Not found!"
        })
    }

    filedata.forEach((item, index) => {
        if(item.id === id) {
            filedata.splice(index, 1)
        }
    })

    write_file("data.json", filedata)
    res.status(201).json({
        messaga: "Succesful delete!"
    })
   }catch (error) {
    res.status(500).json({
        messaga: error.messaga
    })
   }
}

module.exports = {
    addlandshaft,
    alllandshaft,
    onelandshaft,
    updatelanshaft,
    deletelandshaft
}