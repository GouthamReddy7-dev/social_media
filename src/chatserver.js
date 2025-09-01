import express from "express"
import cors from "cors"
import http from "http"
import {Server} from "socket.io"

const app=express()
app.use(cors())

const server=http.createServer(app)


const io=new Server(server,{
    cors:{
        origin:"*",
        methods:["POST","GET"]

    }
})

io.on("connection",(socket)=>{
    console.log("User Connected",socket.id)

    socket.on("send_message",(data)=>{
        console.log(data.message)
        socket.broadcast.emit("recived_message",data.message)
    })
})




server.listen(3002,()=>{
    console.log("server is listening in port 3002 !!!!")
})