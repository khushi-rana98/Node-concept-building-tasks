const fs=require('fs');
const zlib=require('zlib');

const readStream = fs.createReadStream('input.txt','utf8');

const writeStream=fs.createWriteStream('input.txt.gz');

const gzip = zlib.createGzip();

readStream.pipe(gzip).pipe(writeStream);

writeStream.on('finish',()=>{
  console.log("File successfully compressed to input.txt.gz");


  const compressedStream = fs.createReadStream('input.txt.gz');
  const unzipStream = zlib.createUnzip();
  const outputStream=fs.createWriteStream("decompressed.txt");

  compressedStream.pipe(unzipStream).pipe(outputStream);

  outputStream.on('finish',()=>
  console.log("File successfully decompressed to decompressed.txt"));
})





