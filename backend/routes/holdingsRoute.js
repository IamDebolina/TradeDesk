const router = require("express").Router();
const { fetchHoldings } = require("../controllers/holdingsController");

router.get("/allHoldings", fetchHoldings);

module.exports = router;