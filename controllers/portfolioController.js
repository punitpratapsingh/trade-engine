const Trade = require("../models/Trade");
const { calculatePortfolio } = require("../services/portfolioService");

exports.getPortfolio = async (req, res) => {
    try {
        const trades = await Trade.find().sort({ timestamp: 1 });
        const portfolio = calculatePortfolio(trades);
        res.status(200).json({
            status: "success",
            message: "Portfolio retrieved successfully",
            data: {
                portfolio
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
