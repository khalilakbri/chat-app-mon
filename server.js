import express from "express"
import {createServer} from "http"
import { Server } from "socket.io"

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer)
httpServer.listen(3000)
app.use(express.json())
app.use(express.static("public"))

io.on('connection',(socket)=>{
    console.log(`User connected: ${socket.id}`)

    socket.on("chat message",(msg)=>{
        io.emit("chat message", {
            username:socket.username,
            message:msg
        })
    })

    socket.on("set username",(username)=>{
        socket.username = username
    })
})