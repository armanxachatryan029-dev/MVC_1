const express = require("express");
const router = require("./router")
require("dotenv").config();

const server = express();


server.use(express.json());
server.use("/api", router);


const PORT = process.env.MY_SERVER_PORT;
server.listen(PORT, ()=>{
    console.log(`Server run on port ${PORT}`);
    
});