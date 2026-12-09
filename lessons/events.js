const Emitter = require("events");

const emitter = new Emitter();

emitter.on("message", (data, second, third) => {
    console.log("on message", data, second, third);
});

const MESSAGE = process.env.message || "";

if (MESSAGE) {
    emitter.emit("message", MESSAGE, "second", "third");
} else {
    emitter.emit("message", "No message");
}
