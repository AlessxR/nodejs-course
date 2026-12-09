const fs = require("fs");
const path = require("path");

// fs.mkdirSync(path.resolve(__dirname, "test")); // create a new folder called test in the current directory
// fs.rmdirSync(path.resolve(__dirname, "test")); // remove the test folder and its contents
fs.writeFileSync(path.resolve(__dirname, "test.txt"), "Hello Node.js"); // create a new file called test.txt in the current directory and write "Hello Node.js" to it
fs.appendFileSync(path.resolve(__dirname, "test.txt"), "\nHello Node.js again"); // append "Hello Node.js again" to the test.txt file
