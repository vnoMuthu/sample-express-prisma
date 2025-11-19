const express = require("express");
const { signUp, login } = require("../controller/auth.controller");
const router = express.Router();

router.post("/signUp", signUp);
router.post("/login", login);

module.exports = router;
