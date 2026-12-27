
// load environmental variables  from env 
require("dotenv").config();
const cookieParser = require("cookie-parser");
const authRoutes = require("./src/routes/auth.routes");


// import express server 
const express = require('express');



//create  exppress application 
const app = express();

//json middleware 
app.use(express.json());

//use cookie-parser
app.use(cookieParser());



app.use("/api/auth", authRoutes);





//import database 
const connectDB = require("./src/config/db");

// read port 
const port = process.env.PORT || 5000;

//health check route 
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "StockFlow is running now",
    });
});

// start listening requests on the port
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`server is running on http://localhost:${port}`);
    });
});