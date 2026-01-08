const net= require('net');
const readline=require('readline');

const rl=readline.createInterface({
  input:process.stdin,
  output:process.stdout
});

const client=net.createConnection({port:4000,host:'127.0.0.1'},()=>{
  console.log("Connected to server");

  rl.question("Enter ur name: ",(name)=>{
    rl.question("Enter ur course: ",(course)=>{
      const studentDetails=`Student name: ${name}, Course: ${course}`;
      client.write(studentDetails);
      rl.close();
    })
  })
});
client.on('data',(data)=>{ //got the acknowloedge from server: i m done sending or receiving msg
  console.log("Server says: ",data.toString());
  client.end();
});

client.on('end',()=>{ //listener: end event from server side
  console.log("Connection closed");
});

client.on('error',(err)=>{
  console.log("Error: ",err.message);
})