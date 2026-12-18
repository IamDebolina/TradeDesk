const { getAllPositions } = require("../services/positionsService");

const fetchPositions = async (req, res, next) => {
  try {
    const positions = await getAllPositions();
    res.json(positions);
  } catch (err) {
    next(err);
  }
};

module.exports = { fetchPositions };