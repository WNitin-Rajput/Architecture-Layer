const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    stock: 20
  }
];

const coupons = [
  {
    code: "SAVE10",
    expiryDate: new Date("2030-12-31")
  }
];

const orders = [];

module.exports = {
  products,
  coupons,
  orders
};