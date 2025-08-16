const Trade = require("../models/Trade");
const { calculatePnL } = require("../services/portfolioService");

// Hardcoded latest prices
const latestPrices = {
    BTC: 42000,
    ETH: 2000,
};

exports.getPnL = async (req, res) => {
    try {
        const trades = await Trade.find().sort({ timestamp: 1 });
        const { realizedPnL, unrealizedPnL } = calculatePnL(trades, latestPrices);
        res.status(200).json({
            status: "success",
            message: "PnL calculated successfully",
            data: {
                realizedPnL,
                unrealizedPnL
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
