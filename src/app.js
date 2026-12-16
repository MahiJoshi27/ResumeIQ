const express = require("express");

const app = express();  // server ko initiate krna , server ka instance create krna.

app.use(express.json()); 
//middleware function jo request ko parse krta hai aur json format me convert krta hai.




module.exports = app;


