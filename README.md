# Proyecto Microservicios con API Gateway (Node.js)

Este proyecto es un ejemplo práctico de una arquitectura de **microservicios** utilizando **Node.js + Express** y un **API Gateway** como punto de entrada.

---

# Concepto

El sistema está compuesto por:

* **API Gateway** → Punto de entrada único
* **User Service** → Gestión de usuarios
* **Order Service** → Gestión de órdenes

---

# Estructura del proyecto

```bash
proyecto-microservicios/
│
├── api-gateway/
│   ├── src/
│   │   └── gateway.js
│   └── package.json
│
├── user-service/
│   ├── src/
│   │   ├── user-service.js
│   │   ├── controllers/
│   │   │   └── userController.js
│   │   ├── models/
│   │   │   └── userModel.js
│   │   ├── routes/
│   │   │   └── userRoutes.js
│   │   └── data/
│   │       └── users.json
│   └── package.json
│
├── order-service/
│   ├── src/
│   │   ├── order-service.js
│   │   ├── controllers/
│   │   │   └── orderController.js
│   │   ├── models/
│   │   │   └── orderModel.js
│   │   ├── routes/
│   │   │   └── orderRoutes.js
│   │   └── data/
│   │       └── orders.json
│   └── package.json
```

---

# API Gateway

## package.json

```json
{
  "name": "api-gateway",
  "version": "1.0.0",
  "main": "src/gateway.js",
  "scripts": {
    "start": "node src/gateway.js"
  },
  "dependencies": {
    "express": "^4.19.2",
    "http-proxy-middleware": "^3.0.0"
  }
}
```

## gateway.js

```javascript
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "API Gateway funcionando" });
});

app.use("/users", createProxyMiddleware({
  target: "http://localhost:3001",
  changeOrigin: true
}));

app.use("/orders", createProxyMiddleware({
  target: "http://localhost:3002",
  changeOrigin: true
}));

app.listen(3000, () => {
  console.log("API Gateway en http://localhost:3000");
});
```

---

# User Service

## package.json

```json
{
  "name": "user-service",
  "version": "1.0.0",
  "main": "src/user-service.js",
  "scripts": {
    "start": "node src/user-service.js"
  },
  "dependencies": {
    "express": "^4.19.2"
  }
}
```

## users.json

```json
[
  { "id": 1, "name": "Juan" },
  { "id": 2, "name": "María" }
]
```

## Modelo

```javascript
const users = require("../data/users.json");

function getAllUsers() {
  return users;
}

function getUserById(id) {
  return users.find(user => user.id === Number(id));
}

module.exports = { getAllUsers, getUserById };
```

## Controlador

```javascript
const userModel = require("../models/userModel");

function getUsers(req, res) {
  res.json({ ok: true, data: userModel.getAllUsers() });
}

function getUserById(req, res) {
  const user = userModel.getUserById(req.params.id);

  if (!user) {
    return res.status(404).json({ ok: false, message: "Usuario no encontrado" });
  }

  res.json({ ok: true, data: user });
}

module.exports = { getUsers, getUserById };
```

## Rutas

```javascript
const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");

router.get("/", controller.getUsers);
router.get("/:id", controller.getUserById);

module.exports = router;
```

## Servidor

```javascript
const express = require("express");
const routes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

app.use("/users", routes);

app.listen(3001, () => {
  console.log("User Service en http://localhost:3001");
});
```

---

# Order Service

## orders.json

```json
[
  { "id": 1, "product": "Laptop", "userId": 1 },
  { "id": 2, "product": "Mouse", "userId": 2 }
]
```

## Modelo

```javascript
const orders = require("../data/orders.json");

function getAllOrders() {
  return orders;
}

function getOrderById(id) {
  return orders.find(order => order.id === Number(id));
}

module.exports = { getAllOrders, getOrderById };
```

## Controlador

```javascript
const model = require("../models/orderModel");

function getOrders(req, res) {
  res.json({ ok: true, data: model.getAllOrders() });
}

function getOrderById(req, res) {
  const order = model.getOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({ ok: false, message: "Orden no encontrada" });
  }

  res.json({ ok: true, data: order });
}

module.exports = { getOrders, getOrderById };
```

## Rutas

```javascript
const express = require("express");
const router = express.Router();
const controller = require("../controllers/orderController");

router.get("/", controller.getOrders);
router.get("/:id", controller.getOrderById);

module.exports = router;
```

## Servidor

```javascript
const express = require("express");
const routes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());

app.use("/orders", routes);

app.listen(3002, () => {
  console.log("Order Service en http://localhost:3002");
});
```

---

#  Cómo ejecutar

Instalar dependencias en cada servicio:

```bash
cd api-gateway && npm install
cd ../user-service && npm install
cd ../order-service && npm install
```

Ejecutar cada servicio:

```bash
# Terminal 1
cd api-gateway && npm start

# Terminal 2
cd user-service && npm start

# Terminal 3
cd order-service && npm start
```

---

# Endpoints

## Usuarios

* [http://localhost:3000/users](http://localhost:3000/users)
* [http://localhost:3000/users/1](http://localhost:3000/users/1)

## Órdenes

* [http://localhost:3000/orders](http://localhost:3000/orders)
* [http://localhost:3000/orders/1](http://localhost:3000/orders/1)

---

# Flujo

1. Cliente hace petición
2. API Gateway la recibe
3. Gateway redirige al microservicio
4. Microservicio responde
5. Gateway devuelve respuesta

---

# Conclusión

Este proyecto demuestra:

* Separación de responsabilidades
* Escalabilidad
* Uso de API Gateway

 Base perfecta para evolucionar a sistemas reales con autenticación, bases de datos y Docker.
