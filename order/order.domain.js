function calculateDiscount(quantity, coupon) {
  let discount = 0;

  if (
    coupon &&
    new Date(coupon.expiryDate) > new Date()
  ) {
    discount += 0.10;
  }

  if (quantity > 10) {
    discount += 0.05;
  }

  return discount;
}

function calculateTotal(price, quantity, discount) {
  return price * quantity * (1 - discount);
}

module.exports = {
  calculateDiscount,
  calculateTotal
};