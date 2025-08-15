const express = require("express");
const { getEmployers } = require("./employer.controller");

const router = express.Router();

router.get("/", getEmployers);

module.exports = router;
