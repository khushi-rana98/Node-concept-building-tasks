const express=require('express');
const http=require('http');
const {Server}= require('socket.io');



const app=express();
const path=require('path');

const server=http.createServer(app);
const io = new Server(server);


let count=0;

app.get('/',(req,res)=>{
  res.sendFile(path.join(__dirname,"index.html"));
});

io.on('connection',(socket)=>{
console.log("Client connected!");
count++;

console.log("Visitor COunt: ",count);

if(count%2!==0){
io.emit("visitorCount",count);
}

socket.on("studentDetails",(student)=>{
  console.log("Students data received!");
  console.log(student);
});


socket.on("disconnect",()=>{
  console.log("Client disconnected!");
});

});

server.listen(3000,()=>
console.log("Server running on localhost:3000"));