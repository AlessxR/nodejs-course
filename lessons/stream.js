// Readable
// Writable
// Duplex = Read + Write
// Transform = Duplex + Modify data

const fs = require("fs");
const path = require("path");

// fs.readFile(path.join(__dirname, "test.txt"), "utf-8", (err, data) => {
//     if (err) {
//         throw err;
//     }
//     console.log("Data", data);
// });

const stream = fs.createReadStream(path.join(__dirname, "test.txt"), "utf-8");

// get the data in chunks, not all at once
stream.on("data", (chunk) => {
    console.log("New chunk received");
    console.log(chunk);
});
