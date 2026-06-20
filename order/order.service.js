const repository = require("./order.repository");
const domain = require("./order.domain");

function placeOrder(data) {
  const { productId, quantity, couponCode } = data;

  if (!productId || !quantity || quantity <= 0) {
    throw new Error("Invalid input");
  }

  const product =
    repository.findProductById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  if (product.stock < quantity) {
    throw new Error("Insufficient stock");
  }

  let coupon = null;

  if (couponCode) {
    coupon =
      repository.findCouponByCode(couponCode);
  }

  const discount =
    domain.calculateDiscount(
      quantity,
      coupon
    );

  const total =
    domain.calculateTotal(
      product.price,
      quantity,
      discount
    );

  repository.createOrder(
    productId,
    quantity,
    total
  );

  repository.updateProductStock(
    productId,
    quantity
  );

  return { total };
}

module.exports = {
  placeOrder
};