const model = require("./model");

class RedisController {
    static async insert(req, res) {
        try {
            console.log(1);
            
            const { data } = req.body;

            if (!data) {
                throw new Error("empty");
            }
            res.status(200).send("Data created.");
            const response = await model.insert(data);
        } catch (error) {
            console.log("Error:", error.message);
        }
    };

    static update(req, res) {
        try {

        } catch (error) {
            console.log("Error:", error.message);
        }
    };

    static deleteOne(req, res) {
        try {

        } catch (error) {
            console.log("Error:", error.message);
        }
    };

    static deleteALl(req, res) {
        try {

        } catch (error) {
            console.log("Error:", error.message);
        }
    };

    static getAll(req, res) {
        try {

        } catch (error) {
            console.log("Error:", error.message);
        }
    };

    static getOne(req, res) {
        try {

        } catch (error) {
            console.log("Error:", error.message);
        }
    }
};

module.exports = RedisController;