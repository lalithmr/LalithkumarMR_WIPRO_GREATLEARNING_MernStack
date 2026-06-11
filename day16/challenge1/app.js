const express = require("express");
const app = express();
app.get("/", (req, res) => {
    res.send("Hii,Hello Node.JS");
});
app.listen(8008, () => {
    console.log("Server running on http://localhost:8008");
});