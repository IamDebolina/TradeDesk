const { HoldingsModel } = require("../models/HoldingsModel");

const getAllHoldings = async () => HoldingsModel.find({});

module.exports = { getAllHoldings };