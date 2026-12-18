const { OrdersModels } = require("../models/OrdersModels");

const getAllOrders = async () => OrdersModels.find({});

const createOrder = async ({ name, qty, price, mode }) => {
  const newOrder = new OrdersModels({ name, qty, price, mode });
  return newOrder.save();
};

module.exports = { getAllOrders, createOrder };