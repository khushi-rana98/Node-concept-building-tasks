const express=require('express');
const http=require('http');
const {Server} = require('socket.io');

const app=express();
const server = http.createServer(app);
const io= new Server(server);

app.use(express.static('public'));

io.on('connection',(socket)=>{
  console.log("Client connected");

  socket.on("wowMessage",(msg)=>{
    console.log("Received from client: ",msg);
  });

  socket.on('disconnect',()=>{
    console.log("Client disconnected!");
  });

});
server.listen(3000,()=>
console.log("Server running on localhost:3000"));