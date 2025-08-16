const express = require("express");
const { getPnL } = require("../controllers/pnlController");

const router = express.Router();

router.get("/pnl", getPnL);

module.exports = router;
