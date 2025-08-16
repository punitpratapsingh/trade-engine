Designed the system using SOLID principles with clear separation: controllers, services, repositories, and utilities.

Implemented mongodb trade storage with FIFO lots.

Trades endpoint to get make thr trade BUY and SELL

Portfolio endpoint shows quantity, average entry price, and open positions.

PnL endpoint computes realized (FIFO) and unrealized PnL using static latest prices.

Added unit tests, for easy testing and running.

// Command to run the test


1. npm install
2. npm test
3. npm start

// Api for system

Here are 

POST /trades Add a new trade with id, symbol, side (buy/sell), price, quantity, and timestamp.

curl --location 'http://localhost:3000/trades/trade' \
--header 'Content-Type: application/json' \
--data '{
    "symbol": "BTC",
    "side": "BUY",
    "price": 40000,
    "quantity": 5
  }'

RESPONSE
{
    "status": "success",
    "message": "Trade recorded successfully",
    "data": {
        "trade": {
            "symbol": "BTC",
            "side": "BUY",
            "price": 40000,
            "quantity": 5,
            "timestamp": "2025-08-16T16:33:13.001Z",
            "_id": "68a0b2c97e0d68ce69d62c7c",
            "__v": 0
        }
    }
}


GET /portfolio  View current holdings with quantity, average entry price,
 and open lots per symbol.
curl --location 'http://localhost:3000/portfolios/portfolio'
RESPONSE
{
    "status": "success",
    "message": "Portfolio retrieved successfully",
    "data": {
        "portfolio": {
            "BTC": {
                "quantity": 30,
                "avgEntryPrice": 40000
            }
        }
    }
}


GET /pnl Get realized PnL (closed trades) and unrealized PnL (open positions at latest price).

curl --location 'http://localhost:3000/profitnloss/pnl'
RESPONSE
{
    "status": "success",
    "message": "PnL calculated successfully",
    "data": {
        "realizedPnL": 0,
        "unrealizedPnL": 60000
    }
}
