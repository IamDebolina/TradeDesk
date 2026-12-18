const router = require("express").Router();
const { fetchOrders, addOrder } = require("../controllers/ordersController");
const { validateOrder } = require("../middleware/validateOrder");

router.get("/allOrders", fetchOrders);
router.post("/newOrder", validateOrder, addOrder);

module.exports = router;