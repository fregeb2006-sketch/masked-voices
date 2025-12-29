const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

// VERY IMPORTANT LINE
app.use(express.static(__dirname + "/public"));

io.on("connection", socket => {

  socket.on("join", room => {
    socket.join(room);
    socket.room = room;
  });

  socket.on("msg", msg => {
    io.to(socket.room).emit("msg", msg);
  });

});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
