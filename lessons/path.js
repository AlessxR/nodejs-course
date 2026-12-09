const path = require("path");

console.log(path.join("first", "second")); // first\second
console.log("Join with __dirname", path.join(__dirname, "first", "second")); // f:\Projects\nodejs-course\lessons\first\second, where is __dirname is the current directory of the file
console.log("Get absolute path", path.resolve("first", "second")); // Get absolute path f:\Projects\nodejs-course\first\secon
const fullpath = path.resolve(__dirname, "first", "second", "third", "fourth");
console.log(path.parse(fullpath)); // { root: 'f:\\', dir: 'f:\\Projects\\nodejs-course\\lessons\\first\\second\\third', base: 'fourth', ext: '', name: 'fourth' }
console.log(path.sep); // get the path separator \ for windows and / for linux

///////////////////////////////
const siteURL = "https://localhost:8000/user?id=5123";
const url = new URL(siteURL); // full information about the url
console.log(url.href);
console.log(url.hostname);
