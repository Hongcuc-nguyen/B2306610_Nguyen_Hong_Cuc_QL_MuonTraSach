const express = require("express");
const muonsach = require("../controllers/muonsach.controller");
const router = express.Router();

router.route("/").get(muonsach.findAll).post(muonsach.create);

// 1. PHẢI NẰM TRÊN NHE BÀ
router.route("/renew/:id").put(muonsach.renew); 

// 2. DÒNG NÀY PHẢI NẰM DƯỚI
router.route("/:id").put(muonsach.update);

module.exports = router;