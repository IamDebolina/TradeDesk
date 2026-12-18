// Simulated live market feed emitting price ticks every 2 seconds
const BASE_PRICES = {
  INFY: 1555.45,
  ONGC: 116.8,
  TCS: 3194.8,
  KPITTECH: 266.45,
  QUICKHEAL: 308.55,
  WIPRO: 577.75,
  M_M: 779.8,
  RELIANCE: 2112.4,
  HUL: 512.4,
};

const startMarketFeed = (io) => {
  const prices = { ...BASE_PRICES };

  const interval = setInterval(() => {
    const updates = Object.entries(prices).map(([symbol, lastPrice]) => {
      const changePct = (Math.random() - 0.5) * 0.8; // -0.4% to +0.4%
      const nextPrice = Number((lastPrice * (1 + changePct / 100)).toFixed(2));
      prices[symbol] = nextPrice;
      return {
        name: symbol,
        price: nextPrice,
        percent: `${changePct >= 0 ? "+" : ""}${changePct.toFixed(2)}%`,
        isDown: changePct < 0,
      };
    });

    io.emit("market:ticks", updates);
  }, 2000);

  return () => clearInterval(interval);
};

module.exports = { startMarketFeed };