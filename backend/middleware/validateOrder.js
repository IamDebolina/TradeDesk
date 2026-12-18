const validateOrder = (req, res, next) => {
  const { name, qty, price, mode } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ success: false, message: "Valid stock name is required" });
  }
  if (!qty || Number(qty) <= 0) {
    return res.status(400).json({ success: false, message: "Quantity must be greater than 0" });
  }
  if (!price || Number(price) <= 0) {
    return res.status(400).json({ success: false, message: "Price must be greater than 0" });
  }
  if (!mode || !["BUY", "SELL"].includes(String(mode).toUpperCase())) {
    return res.status(400).json({ success: false, message: "Mode must be BUY or SELL" });
  }

  next();
};

module.exports = { validateOrder };