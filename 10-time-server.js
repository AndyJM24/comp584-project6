const net = require("net");
const port = Number(process.argv[2]);
// Add a leading zero when the value has only one digit
function twoDigits(value) {
  return String(value).padStart(2, "0");
}

const server = net.createServer(function (socket) {
  const now = new Date();
  const year = now.getFullYear();
  // Add 1 because JavaScript starts counting months at 0
  const month = twoDigits(now.getMonth() + 1);
  const day = twoDigits(now.getDate());
  const hour = twoDigits(now.getHours());
  const minute = twoDigits(now.getMinutes());

  // Send the date and time, then close the connection
  socket.end(`${year}-${month}-${day} ${hour}:${minute}\n`);
});

server.listen(port);