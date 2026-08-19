const express = require("express");
const nxb = require("../controllers/nhaxuatban.controller");
const router = express.Router();

router.route("/")
    .get(nxb.findAll)
    .post(nxb.create);

router.route("/:id")
    .get(nxb.findOne)
    .put(nxb.update) // Lệnh sửa nằm ở đây là chuẩn nhất
    .delete(nxb.delete);

module.exports = router;