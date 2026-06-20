const db = require("../database");

function findProductById(id) {
  return db.products.find(
    product => product.id === Number(id)
  );
}

function findCouponByCode(code) {
  return db.coupons.find(
    coupon => coupon.code === code
  );
}

function createOrder(productId, quantity, total) {
  const order = {
    id: db.orders.length + 1,
    productId,
    quantity,
    total
  };

  db.orders.push(order);

  return order;
}

function updateProductStock(productId, quantity) {
  const product = findProductById(productId);

  if (product) {
    product.stock -= quantity;
  }
}

module.exports = {
  findProductById,
  findCouponByCode,
  createOrder,
  updateProductStock
};