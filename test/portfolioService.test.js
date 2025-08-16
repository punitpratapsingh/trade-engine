const { expect } = require("chai");
const { calculatePortfolio, calculatePnL } = require("../services/portfolioService");

describe("Portfolio & PnL Service", () => {
  it("should calculate portfolio correctly after multiple buys", () => {
    const trades = [
      { symbol: "BTC", side: "BUY", price: 40000, quantity: 1 },
      { symbol: "BTC", side: "BUY", price: 42000, quantity: 1 }
    ];

    const portfolio = calculatePortfolio(trades);

    expect(portfolio).to.have.property("BTC");
    expect(portfolio.BTC.quantity).to.equal(2);
    expect(portfolio.BTC.avgEntryPrice).to.equal(41000); // (40000+42000)/2
  });

  it("should calculate realized PnL correctly after a sell (FIFO)", () => {
    const trades = [
      { symbol: "BTC", side: "BUY", price: 40000, quantity: 1 },
      { symbol: "BTC", side: "BUY", price: 42000, quantity: 1 },
      { symbol: "BTC", side: "SELL", price: 43000, quantity: 1 }
    ];

    const { realizedPnL } = calculatePnL(trades, { BTC: 44000 });

    expect(realizedPnL).to.equal(3000); // Sold first lot: (43000 - 40000) * 1
  });

  it("should calculate unrealized PnL correctly", () => {
    const trades = [
      { symbol: "BTC", side: "BUY", price: 40000, quantity: 1 },
      { symbol: "BTC", side: "BUY", price: 42000, quantity: 1 },
      { symbol: "BTC", side: "SELL", price: 43000, quantity: 1 }
    ];

    const { unrealizedPnL } = calculatePnL(trades, { BTC: 44000 });

    // Remaining lot is from second buy @42000
    expect(unrealizedPnL).to.equal(2000); // (44000 - 42000) * 1
  });

  it("should return zero for empty trades", () => {
    const portfolio = calculatePortfolio([]);
    const { realizedPnL, unrealizedPnL } = calculatePnL([], { BTC: 44000 });

    expect(portfolio).to.deep.equal({});
    expect(realizedPnL).to.equal(0);
    expect(unrealizedPnL).to.equal(0);
  });
});
