const Redis = require("ioredis");
const redis = new Redis();

redis.on("connect", ()=>{
    console.log("Redis connected.");
})

redis.on("error",(error)=>{
    console.log("error:",error.message);
})

module.exports = redis;