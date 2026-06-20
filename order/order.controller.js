const service = require("./order.service");

function placeOrder(req, res) {
  try {
    const result =
      service.placeOrder(req.body);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({
      error: error.message
    });
  }
}

module.exports = {
  placeOrder
};