const model = require("../models/orderModel");

function getOrders(req, res) {
  console.log("--->📝[Order Service]✔️ 🚀 Respondiendo listado de órdenes correctamente ✅🚀 ");
  res.json({ ok: true, data: model.getAllOrders() });
}

function getOrderById(req, res) {
  const order = model.getOrderById(req.params.id);

  if (!order) {
    console.log(`-->⛔❌⚠️ [Order Service] Orden no encontrada: id=${req.params.id} ⚠️ ❌ ⛔`);
    return res.status(404).json({ ok: false, message: "-->⛔❌⚠️ Orden no encontrada ⚠️ ❌ ⛔" });
  }

  console.log(`--> ✅ [Order Service] ✅ Respondiendo orden id=${req.params.id}✅‼`);
  res.json({ ok: true, data: order });
}

module.exports = { getOrders, getOrderById };