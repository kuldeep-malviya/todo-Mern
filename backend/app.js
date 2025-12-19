import  mongoose from "mongoose"
import express from "express"
import cors from "cors"
const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extends:true}))

mongoose.connect("mongodb://localhost:27017/todomern")
.then(()=>{
    console.log(`mongodb connecteed successfully `)
})
.catch((error)=>{
console.log(error)
})
const todoSchema = new mongoose.Schema({
    title:String,
    date:String
})

const todoModel = mongoose.model("todo",todoSchema)

app.get("/", async (req,res)=>{
    const data = await todoModel.find()
    res.json(data)
})

app.post("/add",async (req,res) => {
    const data = new todoModel(req.body)
    const result = await data.save()
    res.json(result)
})

app.post("/delete",async (req,res) => {
    const data = await todoModel.findByIdAndDelete(req.body.id)
    res.json(data)
})

app.listen(4000,()=>{
    console.log("server is running at http://localhost:4000")
})