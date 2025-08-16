const mongoose = require("mongoose");

const tradeSchema = new mongoose.Schema({
  symbol: { type: String, required: true },
  side: { type: String, enum: ["BUY", "SELL"], required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  timestamp: { type: Date, required: true }
});

module.exports = mongoose.model("Trade", tradeSchema);
