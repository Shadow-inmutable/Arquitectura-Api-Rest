const orders = require("../data/orders.json");

function getAllOrders() {
  return orders;
}

function getOrderById(id) {
  return orders.find(order => order.id === Number(id));
}

module.exports = { getAllOrders, getOrderById };