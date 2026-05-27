import { useEffect, useState , useMemo} from "react";
import { io } from "socket.io-client";
import { Button, Container, Typography, TextField } from "@mui/material";

export default function App() {
  const socket = useMemo(()=> io("http://localhost:3000"),[])

  const [message, setMessage] = useState("");
  const [room , setRoom] = useState("");
  const [socketId, setSocketId] = useState("");
  const [messages, setMessages] = useState([]);
  const [roomName, setRoomName] = useState("");

  useEffect(() => {
    socket.on("connect", () => {
      console.log("front end connected ", socket.id);
      setSocketId(socket.id)
    });

    // socket.on("welcome",(message)=>{
    //   console.log("Recived message from backend : ",message);
    // })

    socket.on("recived-message",(data)=>{
      console.log(`recived message from socket : ${socket.id} : ${data}`)
    })

    socket.on("broadcast-message", (data) => {
      console.log(`recived message from socket : ${socket.id} : ${data}`);
    });

    socket.on("room-message", (data) => {
      console.log(`recived message from socket : ${socket.id} : ${data}`);
      setMessages((messages)=>[...messages,data])
    })

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    socket.emit("message", {message,room});
    setMessage("");
  };

  const joinRoomHandler =(e)=>{
    e.preventDefault();
    socket.emit("join-room",roomName)
    setRoomName("")
  }

  return (
    <>
      <Container maxWidth="sm">
        <Typography variant="h6" component="div">
          {socketId}
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            id="outlined-basic"
            label="Message"
            variant="outlined"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <TextField
            id="outlined-basic"
            label="Room"
            variant="outlined"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary">
            Send
          </Button>
        </form>
        <form onSubmit={joinRoomHandler}>
          <TextField
            id="outlined-basic"
            label="RoomName"
            variant="outlined"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary">
            join
          </Button>
        </form>
      </Container>
      <ul>
        {messages.map((ele, index) => (
          <li key={index}>{ele}</li>
        ))}
      </ul>
    </>
  );
}
