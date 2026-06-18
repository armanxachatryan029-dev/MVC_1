const controller = require("./controller");
const express = require("express");
const router = express.Router();

router.post("/create", controller.insert);
router.get("/findOne/:id",controller.getOne);
router.get("/getAll", controller.getAll);
router.put("/update/:id", controller.update);
router.delete("/deleteOne/:id", controller.deleteOne);
router.delete("/deleteAll", controller.deleteALl);

module.exports = router;