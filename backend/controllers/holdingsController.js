const { getAllHoldings } = require("../services/holdingsService");

const fetchHoldings = async (req, res, next) => {
  try {
    const holdings = await getAllHoldings();
    res.json(holdings);
  } catch (err) {
    next(err);
  }
};

module.exports = { fetchHoldings };