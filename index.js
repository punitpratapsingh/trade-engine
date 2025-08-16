const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
require('dotenv').config();

// Routes
const tradeRoutes = require("./routes/tradeRoutes");
const portfolioRoutes = require("./routes/portfolioRoutes");
const pnlRoutes = require("./routes/pnlRoutes");

const app = express();
app.use(bodyParser.json());

// MongoDB Atlas Connection
const MONGO_URI = process.env.MONGO_URI

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch(err => console.error("MongoDB connection error:", err));

// Use routes
app.use("/trades", tradeRoutes);
app.use("/portfolios", portfolioRoutes);
app.use("/profitnloss", pnlRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Trading API running on port ${PORT}`));
