const express = require("express");

const app = express();  // server ko initiate krna , server ka instance create krna.

app.use(express.json()); //middleware function jo request ko parse krta hai aur json format me convert krta hai.


const authRouter = require("./routes/auth.routes");
app.use("/api/auth", authRouter); //middleware function jo authRouter ko use krta hai aur /api/auth route ke liye handle krta hai.

module.exports = app;


