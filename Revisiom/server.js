const express=require('express');
const app=express();
const fs=require('fs');
const studentDetails=`
Name:Khushi
Regno: 12313633
`;

fs.writeFile('student.txt',studentDetails,(err)=>{
  if(err)
    console.log("Error creating file");
  else
    console.log("Student file created successfully");
});

app.get('/',(req,res)=>{
  res.send("Student information file created in server");
})
app.listen(3000,()=>
console.log("Server running on localhost:3000"));