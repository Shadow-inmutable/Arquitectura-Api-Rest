const express = require("express");
const routes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log(`-->[Order Service] ${req.method} ${req.originalUrl}`);
  next();
});

app.use("/orders", routes);

app.listen(3002, () => {
  console.log("---> ✅📝🚀 Order Service en http://localhost:3002 ✅🚀‼️");
});