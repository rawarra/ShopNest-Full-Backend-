const express = require("express");
const router = express.Router();

const authController = require("../controllers/userauth.controller");

router.post("/register", authController.registerApi);
router.post("/login", authController.loginApi);

module.exports = router;