const Trade = require("../models/Trade");

exports.addTrade = async (req, res) => {
    try {
        const { symbol, side, price, quantity, timestamp } = req.body;

        if (!symbol || !side || !price || !quantity) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const trade = new Trade({
            symbol,
            side,
            price,
            quantity,
            timestamp: timestamp || Date.now(),
        });

        await trade.save();
        res.status(201).json({
            status: "success",
            message: "Trade recorded successfully",
            data: {
                trade
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
