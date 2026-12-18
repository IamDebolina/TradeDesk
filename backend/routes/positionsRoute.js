const router = require("express").Router();
const { fetchPositions } = require("../controllers/positionsController");

router.get("/allPositions", fetchPositions);

module.exports = router;