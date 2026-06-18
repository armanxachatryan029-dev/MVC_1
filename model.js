const redis = require('./redis.config');

class RedisModel{
    static insert(data){
        try {
            return redis.hset("ribbon", data);
        } catch (error) {
            console.log("Error:",error.message);
        }
    };

    static async update(){
        try {
            
        } catch (error) {
            console.log("Error:",error.message);
        }
    };

    static async deleteOne(){
        try {
            
        } catch (error) {
            console.log("Error:",error.message);
        }
    };

    static async deleteALl(){
        try {
            
        } catch (error) {
            console.log("Error:",error.message);
        }
    };

    static async getAll(){
        try {
            
        } catch (error) {
            console.log("Error:",error.message);
        }
    };

    static async getOne(){
        try {
            
        } catch (error) {
            console.log("Error:",error.message);
        }
    }
};

module.exports = RedisModel;