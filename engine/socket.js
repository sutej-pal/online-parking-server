'use strict'

module.exports = function (server) {
    const io = require('socket.io')(server);
    io.on("connection", function (socket) {
        console.log("User Connected");
        socket.on("test", (payload) => {
            io.emit("test", payload);
        })
    })
}
