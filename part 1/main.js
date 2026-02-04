//part 1
// //const fs = require("fs");
// //1
// const readStream = fs.createReadStream("./big.txt");
// let chuncknum = 0 ;
// readStream.on("data", (chunk) => {
//   console.log("--------------------- ",chuncknum++,"---------------------");
//   console.log(chunk);
// });

// //2
// const readStream = fs.createReadStream("./source.txt")
// const writeStream = fs.createWriteStream("./dest.txt")
 
// readStream.on("data", (chunk) => {
//   writeStream.write(chunk)
// });

// readStream.on("end", () => {
//   writeStream.end();
//   console.log("Copy completed");
// });

// //3
//  const readStream = fs.createReadStream("source.txt")
//  const writeStream = fs.createWriteStream("./data.txt.gz");
// const zlib = require("zlib");
// const gzip = zlib.createGzip();

// readStream.pipe(gzip).pipe(writeStream);
