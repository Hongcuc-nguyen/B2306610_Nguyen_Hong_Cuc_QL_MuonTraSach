const express = require("express");
const muonsach = require("../controllers/muonsach.controller");
const router = express.Router();

router.route("/").get(muonsach.findAll).post(muonsach.create);


router.route("/renew/:id").put(muonsach.renew); 


router.route("/:id").put(muonsach.update);

module.exports = router;