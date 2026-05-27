import express from "express"
import {createServer} from "node:http"
import cors from "cors"
import {Server} from "socket.io"
import { log } from "node:console";

const app = express();

app.get("/", (req,res)=>{
  res.status(200).json({
    message : "welcome to homw route",
    uptime : process.uptime()
  })
})

const server = createServer(app);

const io = new Server(server,{
  cors : {
    origin : "http://localhost:5173",
    methods : ["GET","POST"],
    credentials : true
  }
})

io.on("connection",(socket)=>{
  console.log(`user connected to the backend io ${socket.id}`);


  // socket.emit("welcome", "welcome to the backend : emit " + socket.id)

  // socket.broadcast.emit("welcome","welcome to the backend :broadcast "+socket.id)

  socket.on("message",(data)=>{
    console.log("emitted message : ",data);
    // io.emit("recived-message",message); all can see

    // socket.broadcast.emit("broadcast-message", message)
    // except me all can see



    const {message,room}=data
    io.to(room).emit("room-message",message)
  })

  socket.on("join-room", (room) => {
    console.log(`joined the room: ${room}`);

    socket.join(room)

  })

  socket.on("disconnect",()=>{
    console.log("user disconnected",socket.id);
  })



})

const port = 3000;

server.listen(port,()=>{
  console.log(`server is listening on port : ${port}`);
})
