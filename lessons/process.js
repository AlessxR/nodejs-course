console.log(process.pid); // get current pid
console.log(process.argv); // get command line arguments

if (Math.random() > 0.5) {
    while (true) {}
} else {
    console.log("Done");
    process.exit(); // exit the process
}
