const users = require("../data/users.json");

function getAllUsers() {
  return users;
}

function getUserById(id) {
  return users.find(user => user.id === Number(id));
}

module.exports = { getAllUsers, getUserById };