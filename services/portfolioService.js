/**
 * FIFO-based portfolio & PnL calculation
 */
function calculatePortfolio(trades) {
    const positions = {};
  
    trades.forEach((trade) => {
      const { symbol, side, price, quantity } = trade;
      if (!positions[symbol]) positions[symbol] = [];
  
      if (side === "BUY") {
        positions[symbol].push({ price, quantity });
      } else if (side === "SELL") {
        let qtyToSell = quantity;
        while (qtyToSell > 0 && positions[symbol].length > 0) {
          const lot = positions[symbol][0];
          if (lot.quantity <= qtyToSell) {
            qtyToSell -= lot.quantity;
            positions[symbol].shift();
          } else {
            lot.quantity -= qtyToSell;
            qtyToSell = 0;
          }
        }
      }
    });
  
    // Summarize portfolio
    const portfolio = {};
    for (const symbol in positions) {
      const lots = positions[symbol];
      const totalQty = lots.reduce((sum, l) => sum + l.quantity, 0);
      const totalCost = lots.reduce((sum, l) => sum + l.price * l.quantity, 0);
      const avgEntry = totalQty > 0 ? totalCost / totalQty : 0;
  
      portfolio[symbol] = {
        quantity: totalQty,
        avgEntryPrice: avgEntry,
      };
    }
  
    return portfolio;
  }
  
  function calculatePnL(trades, latestPrices) {
    let realizedPnL = 0;
    const positions = {};
  
    trades.forEach((trade) => {
      const { symbol, side, price, quantity } = trade;
      if (!positions[symbol]) positions[symbol] = [];
  
      if (side === "BUY") {
        positions[symbol].push({ price, quantity });
      } else if (side === "SELL") {
        let qtyToSell = quantity;
        while (qtyToSell > 0 && positions[symbol].length > 0) {
          const lot = positions[symbol][0];
          if (lot.quantity <= qtyToSell) {
            realizedPnL += (price - lot.price) * lot.quantity;
            qtyToSell -= lot.quantity;
            positions[symbol].shift();
          } else {
            realizedPnL += (price - lot.price) * qtyToSell;
            lot.quantity -= qtyToSell;
            qtyToSell = 0;
          }
        }
      }
    });
  
    // Unrealized PnL
    let unrealizedPnL = 0;
    for (const symbol in positions) {
      const lots = positions[symbol];
      const currentPrice = latestPrices[symbol] || 0;
      lots.forEach((lot) => {
        unrealizedPnL += (currentPrice - lot.price) * lot.quantity;
      });
    }
  
    return { realizedPnL, unrealizedPnL };
  }
  
  module.exports = { calculatePortfolio, calculatePnL };
  