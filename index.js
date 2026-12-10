const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    if (req.url === "/users") {
        return res.end(JSON.stringify([{ name: "John Doe", age: 30 }]));
    }

    if (req.url === "/posts") {
        return res.end(
            JSON.stringify([
                {
                    title: "First Post",
                    content: "This is the content of the first post.",
                },
            ]),
        );
    }
    res.end("Hello from the server");
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
