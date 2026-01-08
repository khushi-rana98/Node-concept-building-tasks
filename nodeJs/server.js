const express=require('express');
const http=require('http');
const {Server} = require('socket.io');

const app=express();
const server=http.createServer(app);
const io=new Server(server);

app.use(express.static('public'));

io.on("connection",(socket)=>{
  console.log("User connected to support chat");

  socket.emit("serverMessage","Hi, how can i help You!");
  socket.on("disconnect",()=>
  console.log("User disconnected!"));
});
server.listen(4000,()=>
console.log("Server running on localhost:4000"));