const fs=require('fs');
const {Transform} =require('stream');
const zlib=require('zlib');

const writeStream = fs.createWriteStream('transform.txt');
const compressedWriteStream = fs.createWriteStream('transform.txt.gz');

const gzip=zlib.createGzip();
const upperCaseTransform = new Transform({
  transform(chunk,encoding, callback){
    const upperData = chunk.toString().toUpperCase();
    callback(null,upperData);
  }
});


process.stdin
.pipe(upperCaseTransform)
.pipe(writeStream);

process.stdin
.pipe(upperCaseTransform)
.pipe(gzip)
.pipe(compressedWriteStream);
console.log("TYpe sthh and press enter . enter for windows");