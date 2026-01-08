const net = require('net');
const server = net.createServer((socket)=>{
  console.log("Client connected!");

  socket.on('data',(data)=>{
    const studentDetails = data.toString();
    console.log("Students detailed received");
    console.log(studentDetails);
    socket.write("Thnk u for submitting your details");
  });

  socket.on("end",()=>
  console.log("Client disconnected!"));

  socket.on("error",(err)=>{
    console.log("Socket error: ",err);
  });
});
server.listen(4000,()=>
console.log("Server running on localhost:4000"));