const http = require("http");

const routes = require("./routes");

const port = 3000;
const host = "localhost";
const server = http.createServer(routes.reqHandler);

server.listen(3000, "localhost", () => {
  console.log(`Server running at http://${host}:${port}/`);
});
