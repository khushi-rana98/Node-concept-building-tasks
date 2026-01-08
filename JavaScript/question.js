const fs=require('fs');
fs.readFile('demo.txt','utf-8',(err,data)=>{
  if(err){
    console.log("Error reading file");
    return;
  }
  fs.writeFile("copy.txt",data,(err)=>{
    if(err){
      console.log("Error in writing file: ",err);
      return;
    }
    console.log("File written successfully");
    fs.unlink('demo.txt',(err)=>{
      if(err){
        console.log("Error deleting file:",err);
        return;
      }
      console.log("Old file deltd successfully!");
    })
  })
})