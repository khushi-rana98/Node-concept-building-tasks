const fs=require('fs');
const eventEmitter=require('events');

const myEmitter=new eventEmitter;

myEmitter.on('writeFile',()=>{
  fs.writeFile('oldFile.txt',"Hello! this file is created using event emitter",(err)=>{
      if(err){
    console.log("Error in writing file",err);
    return;
  }
  console.log("File written successfully!");
  myEmitter.emit('renameFile');
  });

});

myEmitter.on('renameFile',()=>{
  fs.rename("oldFile.txt","newFile.txt",(err)=>{
    if(err){
      console.log("Error renaming file: ",err);
      return;
    }
    console.log("File renamed successfully!");
  });
});

myEmitter.emit('writeFile');