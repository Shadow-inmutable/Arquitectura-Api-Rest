const userModel = require("../models/userModel");

function getUsers(req, res) {
  console.log("-->📝 [User Service] Respondiendo listado de usuarios!! ✔️ 🚀");
  res.json({ ok: true, data: userModel.getAllUsers() });
}

function getUserById(req, res) {
  const user = userModel.getUserById(req.params.id);

  if (!user) {
    console.log(`--> ❌⚠️ ⛔ [User Service] Usuario no encontrado: id=${req.params.id} ⛔⚠️ ❌`);
    return res.status(404).json({ ok: false, message: " --> ❌⚠️ ⛔ Usuario no encontrado ⛔⚠️ ❌" });
  }

  console.log(`--> ✅ [User Service] Respondiendo usuario id=${req.params.id} ✅`);
  res.json({ ok: true, data: user });
}

module.exports = { getUsers, getUserById };