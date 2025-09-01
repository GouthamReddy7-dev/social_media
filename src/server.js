import express from "express"
import axios from "axios"
import cors from "cors"
import mongoose from "mongoose"
import multer from "multer"
import path from "path"

const app=express()
app.use(express.json())
app.use(cors())
app.use(express.static("public"))
mongoose.connect("mongodb://localhost:27017/app_users")

const usersschema=new mongoose.Schema({
    name:String,
    text:String,
    image:String
})
const usermodel=mongoose.model("posts",usersschema)




const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'public/asserts')
    },
    filename:(req,file,cb)=>{
        cb(null,file.fieldname + '_'+Date.now()+path.extname(file.originalname))
    }
})

const upload=multer({
    storage:storage
})

app.post("/upload",upload.single('img'),(req,res)=>{
    const dict={name:req.body.nme,text:req.body.twt,
        image:req.file.filename}
    console.log(req.file)
    console.log(req.body.twt)
    console.log(dict)
   usermodel.create(dict)
   .then(result=>res.json(result))
   .catch(err=>res.json(err))
})

const regschema=new mongoose.Schema({
    username:String,
    password:String,
    email:String
})

const registermodel=mongoose.model("App_register",regschema)

app.post("/Register",(req,res)=>{
    registermodel.create(req.body)
    .then(result=>res.json(result))
    .catch(err=>res.json(err))
})

app.post("/logins",(req,res)=>{
    //const name=req.body.name
    registermodel.findOne({username:req.body.name})
    .then(user=>{
        if(user){
            if(user.password==req.body.password){
                res.json({status:"successful",name:user.username})
            }
            else{
                res.json({status:"incorrect_password"})
            }
        }
        else{
            res.json({status:"No_record"})
        }
    })
    //console.log(req.body)
    
})


app.get("/getdata",(req,res)=>{
    usermodel.find()
    .then(result=>res.json(result))
    .catch(err=>res.json(err))
})

app.post("/info-data",(req,res)=>{
    console.log(req.body)
    const namess=req.body.name
    console.log(namess)
    usermodel.find({name:namess})
    .then(posts=>res.json(posts))
    .catch(err=>res.json(err))
})

app.listen(3001,()=>{
    console.log("server is listening...!")
})





/*registermodel.findOne({username:req.body.name})
    .then(user=>{
        if(user){
            if(user.password==req.body.password){
                res.json("successful")
            }
            else{
                res.json("incorrect_password")
            }
        }
        else{
            res.json("No_record")
        }
    }) */