const fs=require('fs');
fs.readFile("demo.txt",'utf-8',(err,data)=>
{
  if(err){
    console.log("Error in reading file",err);
    return;
  }

  fs.writeFile("copy.txt",data,(err)=>{
    if(err){
      console.log("Error in writing file: ",err);
      return;
    }
    console.log("File Copied successfully");

    fs.unlink('demo.txt',(err)=>{
      if(err){
        console.log("Error in deleting file: ",err);
        return;
      }
      console.log("Original file deleted!");
    })
  })
})

// const fs= require('fs');
// const data=fs.readFileSync('demo.txt','utf-8');
// fs.writeFileSync("copy.txt",data);
// fs.unlinkSync("demo.txt");
// console.log("File copied n deleted successfully!");
