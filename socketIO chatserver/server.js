const express=require('express');
const http=require('http');
const {Server} =require('socket.io');
const path=require('path');

const app=express();
const server=http.createServer(app);
const io=new Server(server);


app.use(express.static(path.join(__dirname,"public")));


io.on("connection",(socket)=>{
  console.log("Client connected!");

  socket.on("Send",(msg)=>{
    console.log("Message received: ",msg);
    io.emit("getMessage",msg);
  });

 socket.on("disconnect",()=>{
  console.log("User disconnected");
 });
});

// Start server
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});