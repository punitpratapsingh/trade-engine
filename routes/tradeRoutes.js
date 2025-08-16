const express = require("express");
const { addTrade } = require("../controllers/tradeController");

const router = express.Router();

router.post("/trade", addTrade);

module.exports = router;
