const express = require("express");

const orderController = require(
  "./order/order.controller"
);

const app = express();

app.use(express.json());

app.post(
  "/orders",
  orderController.placeOrder
);

app.listen(3000, () => {
  console.log(
    "Server running on http://localhost:3000"
  );
});