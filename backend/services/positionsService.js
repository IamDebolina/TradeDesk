const { PositionsModels } = require("../models/PositionsModels");

const getAllPositions = async () => PositionsModels.find({});

module.exports = { getAllPositions };