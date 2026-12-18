const { getAllOrders, createOrder } = require("../services/ordersService");

const fetchOrders = async (req, res, next) => {
  try {
    const orders = await getAllOrders();
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

const addOrder = async (req, res, next) => {
  try {
    await createOrder(req.body);
    res.status(201).send("Order Saved!");
  } catch (err) {
    next(err);
  }
};

module.exports = { fetchOrders, addOrder };